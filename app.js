// Lista de juegos terminados. Para añadir uno, agrega un objeto y su carátula en /covers.
// "position" es opcional y ajusta qué parte de la imagen se ve (CSS object-position).
const GAMES = [
  { title: "Cuphead", cover: "covers/cuphead.png" },
  { title: "Little Nightmares", cover: "covers/little-nightmares.png" },
  { title: "Hades", cover: "covers/hades.jpg" },
  { title: "Pokémon Violet", cover: "covers/pokemon-violet.jpg" },
  { title: "Super Mario Bros. Wonder", cover: "covers/mario-wonder.jpg" },
  { title: "New Super Mario Bros. U Deluxe", cover: "covers/new-super-mario-bros-u-deluxe.jpg" },
  { title: "Slay the Spire", cover: "covers/slay-the-spire.jpg" },
  { title: "Lost in Random: The Eternal Die", cover: "covers/lost-in-random-eternal-die.jpg" },
  { title: "Neva", cover: "covers/neva.jpg" },
  { title: "Cult of the Lamb: Woolhaven", cover: "covers/cult-of-the-lamb-woolhaven.jpg", tag: "DLC" },
  { title: "Blasphemous 2: Third Sin", cover: "covers/blasphemous-2-third-sin.jpg", tag: "DLC" },
  { title: "Kirby and the Forgotten Land", cover: "covers/kirby-forgotten-land.jpg" },
  { title: "Absolum", cover: "covers/absolum.jpg" },
  { title: "Roguebook", cover: "covers/roguebook.jpg" },
  { title: "Eastward", cover: "covers/eastward.jpg" },
  { title: "The Legend of Zelda: Link's Awakening", cover: "covers/links-awakening.jpg" },
  { title: "Well Dweller", cover: "covers/well-dweller.jpg" },
  { title: "Super Mario 3D World", cover: "covers/mario-3d-world.jpg" },
];

const SLIDE_MS = 5000;
const VIEW_KEY = "games-view";

const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");

function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  for (const child of children) if (child) node.append(child);
  return node;
}

function coverImg(game, lazy) {
  const img = el("img", {
    src: game.cover,
    alt: `Carátula de ${game.title}`,
    loading: lazy ? "lazy" : "eager",
    decoding: "async",
    draggable: false,
  });
  if (game.position) img.style.objectPosition = game.position;
  return img;
}

function tagNode(game) {
  if (!game.tag) return null;
  return el("span", { className: `tag ${game.tag.toLowerCase()}`, textContent: game.tag });
}

/* ---------- Render ---------- */
const slider = $("slider");
const viewport = $("viewport");
const dots = $("dots");
const grid = $("grid");
const bg = $("slider-bg");
const progress = $("progress");
const total = GAMES.length;

$("game-count").textContent = total;

GAMES.forEach((game, i) => {
  viewport.append(
    el("li", { className: "slide", ariaLabel: `${i + 1} de ${total}: ${game.title}` }, [
      el("div", { className: "slide-cover" }, [coverImg(game, i > 1)]),
      el("div", { className: "slide-info" }, [
        el("div", { className: "number", textContent: pad(i + 1) }),
        el("h3", { textContent: game.title }),
        tagNode(game),
      ]),
    ])
  );

  const dot = el("button", { className: "dot", type: "button", role: "tab", ariaLabel: `Ir a ${game.title}` });
  dot.addEventListener("click", () => goTo(i));
  dots.append(dot);

  const card = el("button", { className: "card", type: "button", ariaLabel: `Ver ${game.title} en el carrusel` }, [
    el("div", { className: "card-cover" }, [
      el("span", { className: "card-num", textContent: pad(i + 1) }),
      tagNode(game),
      coverImg(game, true),
      el("p", { className: "card-title", textContent: game.title }),
    ]),
  ]);
  card.addEventListener("click", () => {
    setView("carousel");
    goTo(i, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  grid.append(el("li", {}, [card]));
});

/* ---------- Carrusel ---------- */
let index = 0;
let timer = null;
let settleTimer = null;
let hovering = false;
let touching = false;
let mouseDrag = null;

document.documentElement.style.setProperty("--slide-ms", `${SLIDE_MS}ms`);

const slideWidth = () => viewport.clientWidth || 1;
const currentFromScroll = () => Math.round(viewport.scrollLeft / slideWidth());
const carouselVisible = () => !slider.hidden;

const bgLayers = GAMES.map((g) => {
  const layer = el("div", { className: "bg-layer" });
  layer.style.backgroundImage = `url("${g.cover}")`;
  bg.append(layer);
  return layer;
});
let bgIndex = -1;
function setBg(i) {
  if (i === bgIndex || !bgLayers[i]) return;
  bgLayers[bgIndex]?.classList.remove("active");
  bgLayers[i].classList.add("active");
  bgIndex = i;
}

function updateUI() {
  setBg(index);
  [...dots.children].forEach((d, i) => d.setAttribute("aria-selected", i === index));
  [...viewport.children].forEach((s, i) => s.setAttribute("aria-hidden", i !== index));
}

function goTo(i, smooth = true) {
  index = (i + total) % total;
  updateUI();
  const left = index * slideWidth();
  if (Math.abs(viewport.scrollLeft - left) < 1) {
    restartAutoplay();
  } else {
    viewport.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
    // El autoplay se reinicia cuando termina el scroll (onSettled)
    pause();
  }
}

const next = () => goTo(index + 1);
const prev = () => goTo(index - 1);

function pause() {
  clearTimeout(timer);
  timer = null;
  slider.classList.add("paused");
}

function restartAutoplay() {
  pause();
  if (hovering || touching || mouseDrag || document.hidden || !carouselVisible()) return;
  slider.classList.remove("paused");
  progress.classList.remove("run");
  void progress.offsetWidth; // reinicia la animación CSS
  progress.classList.add("run");
  timer = setTimeout(next, SLIDE_MS);
}

// Cuando el scroll (swipe o programático) se detiene, sincroniza el índice
function onSettled() {
  if (mouseDrag) return;
  const i = currentFromScroll();
  if (i !== index) {
    index = i;
    updateUI();
  }
  restartAutoplay();
}

let bgRaf = 0;
viewport.addEventListener("scroll", () => {
  // Actualiza el fondo mientras se desliza, sin esperar a que termine el scroll
  if (!bgRaf) {
    bgRaf = requestAnimationFrame(() => {
      bgRaf = 0;
      setBg(Math.max(0, Math.min(total - 1, currentFromScroll())));
    });
  }
  pause();
  clearTimeout(settleTimer);
  settleTimer = setTimeout(onSettled, 120);
}, { passive: true });

// Swipe táctil: lo hace el navegador con scroll-snap; solo pausamos mientras hay dedo
viewport.addEventListener("touchstart", () => { touching = true; pause(); }, { passive: true });
const touchEnd = () => {
  touching = false;
  clearTimeout(settleTimer);
  settleTimer = setTimeout(onSettled, 120);
};
viewport.addEventListener("touchend", touchEnd, { passive: true });
viewport.addEventListener("touchcancel", touchEnd, { passive: true });

// Arrastre con ratón en escritorio
viewport.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse" || e.button !== 0) return;
  mouseDrag = { startX: e.clientX, startLeft: viewport.scrollLeft, startIndex: index, moved: false };
  viewport.setPointerCapture(e.pointerId);
  viewport.classList.add("dragging");
  pause();
});
viewport.addEventListener("pointermove", (e) => {
  if (!mouseDrag) return;
  const dx = e.clientX - mouseDrag.startX;
  if (Math.abs(dx) > 3) mouseDrag.moved = true;
  viewport.scrollLeft = mouseDrag.startLeft - dx;
});
function endMouseDrag(e) {
  if (!mouseDrag) return;
  const dx = e.clientX - mouseDrag.startX;
  const { startIndex } = mouseDrag;
  mouseDrag = null;
  viewport.classList.remove("dragging");
  const threshold = slideWidth() * 0.12;
  let target = startIndex;
  if (dx < -threshold) target = Math.min(startIndex + 1, total - 1);
  if (dx > threshold) target = Math.max(startIndex - 1, 0);
  goTo(target);
}
viewport.addEventListener("pointerup", endMouseDrag);
viewport.addEventListener("pointercancel", endMouseDrag);

$("next").addEventListener("click", next);
$("prev").addEventListener("click", prev);

slider.tabIndex = 0;
slider.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
});

slider.addEventListener("pointerenter", (e) => {
  if (e.pointerType === "mouse") { hovering = true; pause(); }
});
slider.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "mouse") { hovering = false; restartAutoplay(); }
});
document.addEventListener("visibilitychange", restartAutoplay);

// Al cambiar el tamaño, mantener alineado el slide actual
window.addEventListener("resize", () => {
  viewport.scrollTo({ left: index * slideWidth(), behavior: "auto" });
});

/* ---------- Cambio de vista ---------- */
const toggle = document.querySelector(".view-toggle");
const gridView = $("grid-view");

function setView(view) {
  const isGrid = view === "grid";
  slider.hidden = isGrid;
  gridView.hidden = !isGrid;
  toggle.dataset.active = view;
  toggle.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  try { localStorage.setItem(VIEW_KEY, view); } catch {}

  if (isGrid) {
    pause();
  } else {
    // Al volver a mostrarse, el ancho cambia: realinear sin animación
    viewport.scrollTo({ left: index * slideWidth(), behavior: "auto" });
    restartAutoplay();
  }
}

toggle.querySelectorAll("button").forEach((b) =>
  b.addEventListener("click", () => setView(b.dataset.view))
);

let initialView = "carousel";
try { if (localStorage.getItem(VIEW_KEY) === "grid") initialView = "grid"; } catch {}
updateUI();
setView(initialView);
