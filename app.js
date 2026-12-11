// Lista de juegos terminados. Para añadir uno, agrega un objeto, su carátula en /covers
// y sus capturas en /shots/<id>/ (1.jpg, 2.jpg… y miniaturas 1-t.jpg, 2-t.jpg…).
// "shots" es el número de capturas. "position" es opcional y ajusta qué parte de la carátula se ve.
const GAMES = [
  {
    id: "cuphead",
    title: "Cuphead",
    cover: "covers/cuphead.jpg",
    developer: "Studio MDHR",
    year: 2017,
    genre: "Run and gun",
    shots: 5,
    description:
      "Un run and gun centrado en jefes, animado a mano al estilo de los dibujos animados de los años 30. Cuphead y Mugman apostaron su alma con el Diablo y ahora tienen que saldar la deuda.",
  },
  {
    id: "little-nightmares",
    title: "Little Nightmares",
    cover: "covers/little-nightmares.jpg",
    developer: "Tarsier Studios",
    year: 2017,
    genre: "Plataformas · Terror",
    shots: 5,
    description:
      "Six, una niña con impermeable amarillo, intenta escapar de las Fauces, un barco lleno de criaturas grotescas. Puzles, sigilo y una atmósfera inquietante.",
  },
  {
    id: "hades",
    title: "Hades",
    cover: "covers/hades.jpg",
    developer: "Supergiant Games",
    year: 2020,
    genre: "Roguelike de acción",
    shots: 5,
    description:
      "Zagreo, hijo de Hades, intenta escapar del Inframundo con la ayuda de los dioses del Olimpo. Cada intento fallido hace avanzar la historia.",
  },
  {
    id: "pokemon-violet",
    title: "Pokémon Violet",
    cover: "covers/pokemon-violet.jpg",
    developer: "Game Freak",
    year: 2022,
    genre: "RPG · Mundo abierto",
    shots: 4,
    description:
      "El primer Pokémon de mundo abierto. La región de Paldea se recorre libremente a lomos de Miraidon, con tres historias que se pueden seguir en cualquier orden.",
  },
  {
    id: "mario-wonder",
    title: "Super Mario Bros. Wonder",
    cover: "covers/mario-wonder.jpg",
    developer: "Nintendo",
    year: 2023,
    genre: "Plataformas 2D",
    shots: 5,
    description:
      "Plataformas 2D en el Reino Flor. Las Flores Maravilla transforman cada nivel de forma inesperada, y Mario puede convertirse en elefante.",
  },
  {
    id: "new-super-mario-bros-u-deluxe",
    title: "New Super Mario Bros. U Deluxe",
    cover: "covers/new-super-mario-bros-u-deluxe.jpg",
    developer: "Nintendo",
    year: 2019,
    genre: "Plataformas 2D",
    shots: 4,
    description:
      "Versión para Switch de New Super Mario Bros. U y New Super Luigi U. Plataformas 2D clásicas para hasta cuatro jugadores.",
  },
  {
    id: "slay-the-spire",
    title: "Slay the Spire",
    cover: "covers/slay-the-spire.jpg",
    developer: "Mega Crit",
    year: 2019,
    genre: "Roguelike · Cartas",
    shots: 5,
    description:
      "Mezcla construcción de mazos y roguelike. En cada partida hay que escalar la Aguja, elegir la ruta y mejorar el mazo con cartas y reliquias.",
  },
  {
    id: "lost-in-random-eternal-die",
    title: "Lost in Random: The Eternal Die",
    cover: "covers/lost-in-random-eternal-die.jpg",
    developer: "Stormteller Games",
    year: 2025,
    genre: "Roguelite de acción",
    shots: 5,
    description:
      "Un roguelite inspirado en los juegos de mesa, ambientado en el mundo de Random. Los combates mezclan golpes y tiradas de dado, y las reliquias crean combinaciones para derrotar al Nigrodado.",
  },
  {
    id: "neva",
    title: "Neva",
    cover: "covers/neva.jpg",
    developer: "Nomada Studio",
    year: 2024,
    genre: "Aventura · Plataformas",
    shots: 5,
    description:
      "De los creadores de Gris. Alba y una cría de loba crecen juntas a lo largo de cuatro estaciones, en un mundo que se va corrompiendo.",
  },
  {
    id: "cult-of-the-lamb-woolhaven",
    title: "Cult of the Lamb: Woolhaven",
    cover: "covers/cult-of-the-lamb-woolhaven.jpg",
    tag: "DLC",
    developer: "Massive Monster",
    year: 2026,
    genre: "Expansión",
    shots: 5,
    description:
      "Expansión de Cult of the Lamb. La voz de una diosa olvidada llama al Cordero desde una montaña misteriosa, donde el invierno guarda la verdad sobre los corderos caídos.",
  },
  {
    id: "blasphemous-2-third-sin",
    title: "Blasphemous 2: Third Sin",
    cover: "covers/blasphemous-2-third-sin.jpg",
    tag: "DLC",
    developer: "The Game Kitchen",
    year: 2026,
    genre: "Expansión gratuita",
    shots: 5,
    description:
      "Expansión gratuita de Blasphemous II. El Penitente explora un enorme castillo gótico, con un jefe nuevo, el Látigo con Cuchilla y tres familiares que lo acompañan.",
  },
  {
    id: "kirby-forgotten-land",
    title: "Kirby and the Forgotten Land",
    cover: "covers/kirby-forgotten-land.jpg",
    developer: "HAL Laboratory",
    year: 2022,
    genre: "Plataformas 3D",
    shots: 5,
    description:
      "El primer Kirby principal en 3D. Kirby rescata a los Waddle Dee en un mundo abandonado y puede tragarse coches, conos o máquinas expendedoras para usarlos.",
  },
  {
    id: "absolum",
    title: "Absolum",
    cover: "covers/absolum.jpg",
    developer: "Dotemu · Guard Crush · Supamonks",
    year: 2025,
    genre: "Beat 'em up roguelite",
    shots: 5,
    description:
      "Un beat 'em up roguelite de los creadores de Streets of Rage 4. Los héroes proscritos de Talamh se enfrentan al Rey Sol Azra, con ilustraciones dibujadas a mano.",
  },
  {
    id: "roguebook",
    title: "Roguebook",
    cover: "covers/roguebook.jpg",
    developer: "Abrakam",
    year: 2021,
    genre: "Roguelike · Cartas",
    shots: 5,
    description:
      "Un roguelike de mazos diseñado junto a Richard Garfield, creador de Magic: The Gathering. Dos héroes combinan sus cartas mientras exploran las páginas de un libro mágico.",
  },
  {
    id: "eastward",
    title: "Eastward",
    cover: "covers/eastward.jpg",
    developer: "Pixpil",
    year: 2021,
    genre: "Aventura de acción",
    shots: 5,
    description:
      "Una aventura en pixel art. John, un minero callado, y Sam, una niña misteriosa, viajan hacia el este por un mundo en decadencia.",
  },
  {
    id: "links-awakening",
    title: "The Legend of Zelda: Link's Awakening",
    cover: "covers/links-awakening.jpg",
    developer: "Grezzo",
    year: 2019,
    genre: "Aventura de acción",
    shots: 5,
    description:
      "Remake del clásico de Game Boy de 1993, con un estilo de juguete. Link naufraga en la isla Koholint y debe despertar al Pez del Viento.",
  },
  {
    id: "well-dweller",
    title: "Well Dweller",
    cover: "covers/well-dweller.jpg",
    developer: "Kyle Thompson",
    year: 2026,
    genre: "Metroidvania",
    shots: 5,
    description:
      "Un metroidvania con aire de cuento de hadas oscuro. Glimmer, un pajarito armado con una cerilla, debe enfrentarse a la malvada reina para salvar a su familia.",
  },
  {
    id: "mario-3d-world",
    title: "Super Mario 3D World",
    cover: "covers/mario-3d-world.jpg",
    developer: "Nintendo",
    year: 2021,
    genre: "Plataformas 3D",
    shots: 5,
    description:
      "Plataformas 3D con el traje de gato y multijugador para cuatro. La versión de Switch incluye Bowser's Fury, una aventura de mundo abierto.",
  },
];

const VIEW_KEY = "games-view";

const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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

const shotSrc = (game, n, thumb = false) => `shots/${game.id}/${n}${thumb ? "-t" : ""}.jpg`;

/* ---------- Render ---------- */
const showcase = $("showcase");
const detailBody = showcase.querySelector(".detail-body");
const heroCover = $("hero-cover");
const detailMain = $("detail-main");
const grid = $("grid");
const track = $("gallery-track");
const thumbs = $("gallery-thumbs");
const galleryCount = $("gallery-count");
const zoom = $("zoom");
const total = GAMES.length;

$("game-count").textContent = total;

GAMES.forEach((game, i) => {
  const card = el("button", { className: "card", type: "button", ariaLabel: `Ver ficha de ${game.title}` }, [
    el("div", { className: "card-cover" }, [
      el("span", { className: "card-num", textContent: pad(i + 1) }),
      tagNode(game),
      coverImg(game, true),
      el("p", { className: "card-title", textContent: game.title }),
    ]),
  ]);
  card.addEventListener("click", () => {
    setView("carousel");
    fillDetail(i);
    updateHash();
    showcase.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  });
  grid.append(el("li", {}, [card]));
});

/* ---------- Carrusel general (escritorio) ---------- */
const strip = $("games-strip");
const stripItems = GAMES.map((game, i) => {
  const b = el("button", { className: "strip-item", type: "button", ariaLabel: game.title, title: game.title }, [
    el("img", { src: game.cover, alt: "", loading: "lazy", decoding: "async", draggable: false }),
    el("span", { className: "strip-num", textContent: pad(i + 1) }),
    el("span", { className: "strip-title", textContent: game.title }),
  ]);
  b.addEventListener("click", () => {
    if (isGridMode()) { // en la cuadrícula: abre la ficha de ese juego
      if (viewBusy) return;
      syncToggle("carousel", true);
      exitGrid(i);
    } else if (i !== currentDetail) switchDetail(i - currentDetail);
  });
  strip.append(b);
  return b;
});

function updateStrip(instant = false) {
  stripItems.forEach((b, k) => {
    b.classList.toggle("active", k === currentDetail);
    if (k === currentDetail) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  });
  const a = stripItems[currentDetail];
  if (a && strip.offsetParent !== null) {
    strip.scrollTo({
      left: a.offsetLeft - (strip.clientWidth - a.offsetWidth) / 2,
      behavior: instant || reduceMotion.matches ? "auto" : "smooth",
    });
  }
}

/* ---------- Ficha del juego ---------- */
let currentDetail = -1;
let shotIndex = 0;
let shotTotal = 0;
let shotSettle = null;
let shotTarget = null; // destino de un scroll programático en curso

function fillDetail(i) {
  const game = GAMES[i];
  currentDetail = i;
  updateStrip();
  $("detail-title").textContent = game.title;
  $("detail-num").textContent = `${pad(i + 1)} / ${pad(total)}`;
  $("switch-num").textContent = `${pad(i + 1)} / ${pad(total)}`;
  $("switch-bar").style.width = `${((i + 1) / total) * 100}%`;
  $("detail-desc").textContent = game.description || "";
  const meta = $("detail-meta");
  meta.replaceChildren();
  [game.developer, game.year, game.genre].filter(Boolean).forEach((txt) =>
    meta.append(el("span", { textContent: String(txt) }))
  );
  const tag = tagNode(game);
  if (tag) meta.prepend(tag);

  const cover = $("detail-cover");
  cover.src = game.cover;
  cover.alt = `Carátula de ${game.title}`;
  cover.style.objectPosition = game.position || "";
  $("detail-bg").style.backgroundImage = `url("${game.cover}")`;

  shotTotal = game.shots || 0;
  track.replaceChildren();
  thumbs.replaceChildren();
  const feed = $("shot-feed");
  feed.replaceChildren();
  feed.scrollLeft = 0;
  for (let n = 1; n <= shotTotal; n++) {
    const slide = el("li", { className: "gallery-slide" }, [
      el("img", {
        src: shotSrc(game, n),
        alt: `Captura ${n} de ${game.title}`,
        loading: n === 1 ? "eager" : "lazy",
        decoding: "async",
        draggable: false,
      }),
    ]);
    slide.addEventListener("click", () => openZoom(n - 1));
    track.append(slide);

    const thumb = el("button", { className: "thumb", type: "button", role: "tab", ariaLabel: `Captura ${n}` }, [
      el("img", { src: shotSrc(game, n, true), alt: "", loading: "lazy", decoding: "async", draggable: false }),
    ]);
    thumb.addEventListener("click", () => goToShot(n - 1));
    thumbs.append(thumb);

    // Carrusel de capturas (móvil): al tocar una se abre ampliada
    const item = el("button", { className: "feed-shot", type: "button", ariaLabel: `Ampliar captura ${n}` }, [
      el("img", { src: shotSrc(game, n), alt: "", loading: "lazy", decoding: "async", draggable: false }),
    ]);
    item.addEventListener("click", () => openZoom(n - 1));
    feed.append(el("li", {}, [item]));
  }
  showcase.classList.toggle("no-shots", shotTotal === 0);
  shotIndex = 0;
  shotTarget = null;
  track.scrollLeft = 0;
  updateShotUI();

  // Navegación entre juegos (circular)
  const prevGame = GAMES[(i - 1 + total) % total];
  const nextGame = GAMES[(i + 1) % total];
  $("game-prev").title = $("game-prev").ariaLabel = `Juego anterior: ${prevGame.title}`;
  $("game-next").title = $("game-next").ariaLabel = `Juego siguiente: ${nextGame.title}`;
  $("prev-game").title = $("prev-game").ariaLabel = `Juego anterior: ${prevGame.title}`;
  $("next-game-title").textContent = nextGame.title;
  $("next-game-cover").src = nextGame.cover;
  $("prev-game-cover").src = prevGame.cover;

  // Precarga las carátulas vecinas para que el cambio de juego sea inmediato
  [prevGame, nextGame].forEach((g) => { new Image().src = g.cover; });
}

// El enlace refleja el juego actual (#hades) sin llenar el historial
function updateHash() {
  const hash = `#${GAMES[currentDetail].id}`;
  if (location.hash !== hash) history.replaceState(history.state, "", hash);
}

// Cambio de juego en tres pasos: desvanecer lo actual → precargar la carátula nueva → mostrar lo nuevo
let switching = false;
let queuedStep = 0;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function preloadImage(src) {
  const img = new Image();
  img.src = src;
  // Esperamos como mucho 450 ms: si la red es lenta, mejor mostrar el juego y que la imagen llegue después
  return Promise.race([img.decode().catch(() => {}), sleep(450)]);
}

// Partes que se animan (la barra de cambio de juego de móvil se queda quieta)
const animatedParts = () => [heroCover, ...detailMain.children].filter((n) => n.offsetParent !== null);

async function switchDetail(step) {
  if (showcase.hidden || isGridMode()) return;
  if (switching) {
    queuedStep += step; // clics rápidos: se acumulan y se aplican al terminar
    return;
  }
  switching = true;
  const i = (currentDetail + step + total) % total;
  const next = GAMES[i];
  const dir = step > 0 ? 1 : -1;
  const bgEl = $("detail-bg");
  const animate = !reduceMotion.matches;

  let outAnims = [];
  if (animate) {
    outAnims = animatedParts().map((n) =>
      n.animate(
        [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-dir * 18}px)` }],
        { duration: 200, easing: "cubic-bezier(.4, 0, 1, 1)", fill: "forwards" }
      )
    );
    outAnims.push(bgEl.animate([{ opacity: 1 }, { opacity: 0.25 }], { duration: 240, easing: "ease-in", fill: "forwards" }));
  }
  await Promise.all([...outAnims.map((a) => a.finished.catch(() => {})), preloadImage(next.cover)]);

  fillDetail(i);
  updateHash();
  // Si el usuario había bajado (p. ej. tocó la barra inferior en móvil), vuelve al inicio de la ficha
  const top = showcase.getBoundingClientRect().top;
  if (top < 0) window.scrollTo({ top: window.scrollY + top - 8, behavior: animate ? "smooth" : "auto" });

  if (animate) {
    // Entrada escalonada: carátula, información y galería aparecen una tras otra
    const inAnims = animatedParts().map((n, k) =>
      n.animate(
        [{ opacity: 0, transform: `translateX(${dir * 22}px)` }, { opacity: 1, transform: "none" }],
        { duration: 420, delay: k * 50, easing: "cubic-bezier(.22, .8, .24, 1)", fill: "backwards" }
      )
    );
    inAnims.push(bgEl.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }));
    outAnims.forEach((a) => a.cancel()); // en el mismo frame: sin parpadeo
    await Promise.all(inAnims.map((a) => a.finished.catch(() => {})));
  }

  switching = false;
  if (queuedStep) {
    const s = queuedStep;
    queuedStep = 0;
    switchDetail(s);
  }
}

$("game-prev").addEventListener("click", () => switchDetail(-1));
$("game-next").addEventListener("click", () => switchDetail(1));
$("prev-game").addEventListener("click", () => switchDetail(-1));
$("next-game").addEventListener("click", () => switchDetail(1));

// Teclado: ← → cambian de juego (salvo con el visor abierto, que usa sus propias flechas)
document.addEventListener("keydown", (e) => {
  if (zoom.open || showcase.hidden || isGridMode() || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
  if (e.key === "ArrowRight") { e.preventDefault(); switchDetail(1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); switchDetail(-1); }
});

// Móvil: deslizar la carátula a los lados cambia de juego (el scroll vertical sigue funcionando)
let coverSwipe = null;
const coverImgEl = $("detail-cover");
heroCover.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse" || switching) return;
  coverSwipe = { x: e.clientX, y: e.clientY };
  coverImgEl.style.transition = "none";
});
heroCover.addEventListener("pointermove", (e) => {
  if (!coverSwipe) return;
  const dx = e.clientX - coverSwipe.x;
  if (Math.abs(dx) > Math.abs(e.clientY - coverSwipe.y)) {
    coverImgEl.style.transform = `translateX(${dx * 0.35}px) rotate(${dx * 0.02}deg)`;
  }
});
function endCoverSwipe(e) {
  if (!coverSwipe) return;
  const dx = e.clientX - coverSwipe.x;
  const dy = e.clientY - coverSwipe.y;
  coverSwipe = null;
  coverImgEl.style.transition = "transform .3s cubic-bezier(.22, .8, .24, 1)";
  coverImgEl.style.transform = "";
  if (e.type === "pointerup" && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    switchDetail(dx < 0 ? 1 : -1);
  }
}
heroCover.addEventListener("pointerup", endCoverSwipe);
heroCover.addEventListener("pointercancel", endCoverSwipe);

/* ---------- Galería de capturas ---------- */
function updateShotUI() {
  galleryCount.textContent = shotTotal ? `${shotIndex + 1} / ${shotTotal}` : "";
  [...thumbs.children].forEach((t, n) => t.setAttribute("aria-selected", n === shotIndex));
  $("gallery-prev").disabled = shotIndex === 0;
  $("gallery-next").disabled = shotIndex >= shotTotal - 1;
}

function goToShot(n, smooth = true) {
  if (!shotTotal) return;
  shotIndex = Math.max(0, Math.min(shotTotal - 1, n));
  shotTarget = smooth ? shotIndex : null;
  track.scrollTo({ left: shotIndex * (track.clientWidth || 1), behavior: smooth ? "smooth" : "auto" });
  updateShotUI();
}

// El swipe en la galería lo hace el navegador (scroll-snap); aquí solo sincronizamos el índice
track.addEventListener("scroll", () => {
  clearTimeout(shotSettle);
  shotSettle = setTimeout(() => {
    const n = Math.round(track.scrollLeft / (track.clientWidth || 1));
    // Mientras dura un scroll programático no tocamos el índice (evita saltos en el contador)
    if (shotTarget !== null) {
      if (n === shotTarget) shotTarget = null;
      return;
    }
    if (n !== shotIndex) {
      shotIndex = n;
      updateShotUI();
    }
  }, 80);
}, { passive: true });

// Si el usuario toma el control (swipe o rueda), se cancela el destino programático
["touchstart", "wheel"].forEach((ev) =>
  track.addEventListener(ev, () => { shotTarget = null; }, { passive: true })
);

$("gallery-prev").addEventListener("click", () => goToShot(shotIndex - 1));
$("gallery-next").addEventListener("click", () => goToShot(shotIndex + 1));

window.addEventListener("resize", () => {
  if (!showcase.hidden) goToShot(shotIndex, false);
});

/* ---------- Cambio de vista ---------- */
const toggle = document.querySelector(".view-toggle");
const gridView = $("grid-view");

const desktopMq = window.matchMedia("(min-width: 701px)");
let currentView = "carousel";
let viewBusy = false;
const isGridMode = () => showcase.classList.contains("is-grid");

function syncToggle(view, persist) {
  currentView = view;
  toggle.dataset.active = view;
  toggle.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  if (persist) {
    try { localStorage.setItem(VIEW_KEY, view); } catch {}
  }
}

// En escritorio la cuadrícula es la propia tarjeta con las portadas ampliadas; en móvil sigue siendo una vista aparte
function setView(view, persist = true, animate = false) {
  const isGrid = view === "grid";
  syncToggle(view, persist);
  if (desktopMq.matches) {
    gridView.hidden = true;
    showcase.hidden = false;
    if (isGrid === isGridMode()) return;
    if (isGrid) enterGrid(animate);
    else exitGrid(currentDetail, animate);
    return;
  }
  showcase.classList.remove("is-grid");
  showcase.hidden = isGrid;
  gridView.hidden = !isGrid;
  // Al volver a mostrarse, el ancho de la galería cambia: realinear sin animación
  if (!isGrid) goToShot(shotIndex, false);
}

const stripRects = () => stripItems.map((b) => b.getBoundingClientRect());

// FLIP: cada portada viaja desde su posición anterior hasta la nueva
function flipStrip(first, duration = 520, stagger = 12, easing = "cubic-bezier(.22, .8, .24, 1)") {
  const anims = [];
  stripItems.forEach((b, k) => {
    const f = first[k];
    const l = b.getBoundingClientRect();
    if (!l.width || !f.width) return;
    const dx = f.left - l.left;
    const dy = f.top - l.top;
    const sx = f.width / l.width;
    const sy = f.height / l.height;
    b.style.transformOrigin = "0 0";
    const a = b.animate(
      [{ transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transform: "none" }],
      { duration, delay: k * stagger, easing, fill: "backwards" }
    );
    a.finished.then(() => { b.style.transformOrigin = ""; }).catch(() => {});
    anims.push(a);
  });
  return anims;
}

function animateShowcaseHeight(h0, duration = 520) {
  const h1 = showcase.getBoundingClientRect().height;
  if (Math.abs(h1 - h0) < 2) return [];
  showcase.style.overflow = "hidden";
  const a = showcase.animate(
    [{ height: `${h0}px` }, { height: `${h1}px` }],
    { duration, easing: "cubic-bezier(.22, .8, .24, 1)" }
  );
  a.finished.then(() => { showcase.style.overflow = ""; }, () => { showcase.style.overflow = ""; });
  return [a];
}

const detailParts = () => [detailBody, ...showcase.querySelectorAll(".side-arrow")].filter((n) => n.offsetParent !== null);

async function enterGrid(animate) {
  if (!animate || reduceMotion.matches) {
    showcase.classList.add("is-grid");
    return;
  }
  viewBusy = true;
  const fadeOut = detailParts().map((n) => n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease-in", fill: "forwards" }));
  await Promise.all(fadeOut.map((a) => a.finished.catch(() => {})));
  const first = stripRects();
  const h0 = showcase.getBoundingClientRect().height;
  strip.scrollLeft = 0;
  showcase.classList.add("is-grid");
  fadeOut.forEach((a) => a.cancel());
  animateShowcaseHeight(h0);
  const anims = flipStrip(first);
  await Promise.all(anims.map((a) => a.finished.catch(() => {})));
  viewBusy = false;
}

async function exitGrid(i, animate = true) {
  if (!isGridMode()) return;
  if (viewBusy) return;
  const changed = i !== currentDetail;
  const anim = animate && !reduceMotion.matches;
  const first = anim ? stripRects() : null;
  const h0 = showcase.getBoundingClientRect().height;
  if (changed) { fillDetail(i); updateHash(); }
  showcase.classList.remove("is-grid");
  updateStrip(true);
  goToShot(shotIndex, false);
  if (!anim) return;
  viewBusy = true;
  animateShowcaseHeight(h0);
  const anims = flipStrip(first);
  const fades = detailParts().map((n) =>
    n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, delay: 220, easing: "ease-out", fill: "backwards" })
  );
  await Promise.all([...anims, ...fades].map((a) => a.finished.catch(() => {})));
  viewBusy = false;
}

toggle.querySelectorAll("button").forEach((b) =>
  b.addEventListener("click", () => {
    if (viewBusy || b.dataset.view === currentView) return;
    setView(b.dataset.view, true, true);
  })
);
// Al cruzar el punto de corte entre móvil y escritorio, se reaplica la vista sin animar
desktopMq.addEventListener("change", () => setView(currentView, false));

/* ---------- Enlaces directos (#id) ---------- */
function gameFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  return GAMES.findIndex((g) => g.id === id);
}

window.addEventListener("hashchange", () => {
  const i = gameFromHash();
  if (i < 0 || i === currentDetail) return;
  setView("carousel", false); // mostrar la ficha sin cambiar la vista preferida guardada
  fillDetail(i);
});

window.addEventListener("popstate", () => {
  // "Atrás" con el visor abierto: solo cierra el visor
  if (zoom.open && !history.state?.zoom) zoom.close();
});

const hashIndex = gameFromHash();
let initialView = "carousel";
try { if (localStorage.getItem(VIEW_KEY) === "grid") initialView = "grid"; } catch {}
if (hashIndex >= 0) initialView = "carousel"; // un enlace a un juego siempre abre su ficha
fillDetail(Math.max(0, hashIndex));
setView(initialView, false);

/* ---------- Visor con zoom ---------- */
const zStage = $("zoom-stage");
const zImg = $("zoom-img");
const Z_MAX = 4;
const Z_STEP = 2.5;
let zIndex = 0;
let z = { s: 1, x: 0, y: 0 };
const pointers = new Map();
let gesture = null;
let lastTap = { t: 0, x: 0, y: 0 };

function zGame() {
  return GAMES[currentDetail];
}

function applyZoom(animated = true) {
  zImg.classList.toggle("animated", animated);
  zImg.style.transform = `translate(${z.x}px, ${z.y}px) scale(${z.s})`;
  zoom.classList.toggle("zoomed", z.s > 1.01);
  $("zoom-out").disabled = z.s <= 1.01;
  $("zoom-in").disabled = z.s >= Z_MAX - 0.01;
}

// Mantiene la imagen dentro de la pantalla (sin bordes vacíos al moverla)
function clampZoom() {
  const W = zStage.clientWidth;
  const H = zStage.clientHeight;
  const maxX = Math.max(0, (zImg.offsetWidth * z.s - W) / 2);
  const maxY = Math.max(0, (zImg.offsetHeight * z.s - H) / 2);
  z.x = Math.max(-maxX, Math.min(maxX, z.x));
  z.y = Math.max(-maxY, Math.min(maxY, z.y));
}

// Escala hacia s manteniendo fijo el punto (px, py) de la pantalla
function zoomAt(s, px, py, animated = true) {
  s = Math.max(1, Math.min(Z_MAX, s));
  const r = zStage.getBoundingClientRect();
  const cx = px - r.left - r.width / 2;
  const cy = py - r.top - r.height / 2;
  const k = s / z.s;
  z.x = cx - (cx - z.x) * k;
  z.y = cy - (cy - z.y) * k;
  z.s = s;
  if (s === 1) { z.x = 0; z.y = 0; }
  clampZoom();
  applyZoom(animated);
}

function zoomCenter(s) {
  const r = zStage.getBoundingClientRect();
  zoomAt(s, r.left + r.width / 2, r.top + r.height / 2);
}

function resetZoom(animated = false) {
  z = { s: 1, x: 0, y: 0 };
  applyZoom(animated);
}

function showZoomShot(n, dir = 0) {
  const game = zGame();
  zIndex = (n + game.shots) % game.shots;
  resetZoom();
  zImg.src = shotSrc(game, zIndex + 1);
  zImg.alt = `Captura ${zIndex + 1} de ${game.title}`;
  $("zoom-count").textContent = `${zIndex + 1} / ${game.shots}`;
  if (dir && !reduceMotion.matches) {
    zImg.animate(
      [{ opacity: 0, transform: `translateX(${dir * 40}px)` }, { opacity: 1, transform: "none" }],
      { duration: 320, easing: "cubic-bezier(.22, .8, .24, 1)" }
    );
  }
}

function openZoom(n) {
  const game = zGame();
  if (!game?.shots) return;
  zoom.classList.toggle("single", game.shots < 2);
  showZoomShot(n);
  zoom.showModal();
  $("zoom-close").focus({ preventScroll: true });
  // Entrada propia en el historial: el botón "atrás" del móvil cierra solo el visor
  history.pushState({ ...(history.state || {}), detail: history.state?.detail ?? null, zoom: true }, "", location.hash);
  $("zoom-hint").textContent = matchMedia("(pointer: coarse)").matches
    ? "Doble toque o pellizca para ampliar"
    : "Clic o rueda para ampliar · arrastra para mover";
  zoom.classList.remove("hint-off");
  clearTimeout(openZoom.hintTimer);
  openZoom.hintTimer = setTimeout(() => zoom.classList.add("hint-off"), 2500);
}

zoom.addEventListener("close", () => {
  pointers.clear();
  gesture = null;
  goToShot(zIndex, false); // la galería queda en la última captura vista
  if (history.state?.zoom) history.back();
});

$("zoom-close").addEventListener("click", () => zoom.close());
$("zoom-prev").addEventListener("click", () => showZoomShot(zIndex - 1, -1));
$("zoom-next").addEventListener("click", () => showZoomShot(zIndex + 1, 1));
$("zoom-in").addEventListener("click", () => zoomCenter(z.s < Z_STEP ? Z_STEP : Z_MAX));
$("zoom-out").addEventListener("click", () => zoomCenter(z.s > Z_STEP ? Z_STEP : 1));

// En el documento (no en el visor): si un botón se deshabilita, el foco pasa a <body> y el visor dejaría de recibir teclas
document.addEventListener("keydown", (e) => {
  if (!zoom.open) return;
  if (e.key === "ArrowRight") { e.preventDefault(); showZoomShot(zIndex + 1, 1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); showZoomShot(zIndex - 1, -1); }
  if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomCenter(z.s * 1.5); }
  if (e.key === "-") { e.preventDefault(); zoomCenter(z.s / 1.5); }
});

// Rueda del ratón / pellizco en el trackpad: zoom hacia el cursor
zStage.addEventListener("wheel", (e) => {
  e.preventDefault();
  zoomAt(z.s * Math.exp(-e.deltaY * 0.0025), e.clientX, e.clientY, false);
}, { passive: false });

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

zStage.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;
  try { zStage.setPointerCapture(e.pointerId); } catch {}
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const pts = [...pointers.values()];
  if (pts.length === 1) {
    gesture = { type: "pan", sx: e.clientX, sy: e.clientY, ox: z.x, oy: z.y, moved: false, t: performance.now() };
  } else if (pts.length === 2) {
    const m = mid(pts[0], pts[1]);
    gesture = { type: "pinch", d: dist(pts[0], pts[1]), s: z.s, mx: m.x, my: m.y, ox: z.x, oy: z.y, moved: true };
  }
});

zStage.addEventListener("pointermove", (e) => {
  if (!pointers.has(e.pointerId) || !gesture) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const pts = [...pointers.values()];
  if (gesture.type === "pinch" && pts.length >= 2) {
    const m = mid(pts[0], pts[1]);
    // Restaura el estado inicial del gesto y aplica escala + desplazamiento del punto medio
    z = { s: gesture.s, x: gesture.ox + (m.x - gesture.mx), y: gesture.oy + (m.y - gesture.my) };
    zoomAt(gesture.s * (dist(pts[0], pts[1]) / gesture.d), m.x, m.y, false);
    return;
  }
  const dx = e.clientX - gesture.sx;
  const dy = e.clientY - gesture.sy;
  if (Math.hypot(dx, dy) > 6) gesture.moved = true;
  if (z.s > 1.01) {
    z.x = gesture.ox + dx;
    z.y = gesture.oy + dy;
    clampZoom();
    applyZoom(false);
    zoom.classList.add("dragging");
  } else if (!zoom.classList.contains("single")) {
    // Sin zoom: la imagen sigue al dedo para cambiar de captura
    zImg.classList.remove("animated");
    zImg.style.transform = `translateX(${dx}px)`;
    zImg.style.opacity = String(1 - Math.min(Math.abs(dx) / 600, 0.5));
  }
});

function endPointer(e) {
  if (!pointers.has(e.pointerId)) return;
  pointers.delete(e.pointerId);
  zoom.classList.remove("dragging");
  if (!gesture) return;

  if (gesture.type === "pinch") {
    // Al soltar un dedo del pellizco seguimos moviendo con el otro
    const rest = [...pointers.values()][0];
    gesture = rest ? { type: "pan", sx: rest.x, sy: rest.y, ox: z.x, oy: z.y, moved: true, t: 0 } : null;
    if (z.s < 1.05) resetZoom(true);
    return;
  }

  const dx = e.clientX - gesture.sx;
  const g = gesture;
  gesture = null;
  zImg.style.opacity = "";

  if (z.s <= 1.01 && g.moved) {
    if (Math.abs(dx) > 70 && !zoom.classList.contains("single")) {
      showZoomShot(zIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    } else {
      resetZoom(true); // vuelve a su sitio
    }
    return;
  }
  if (g.moved || e.type === "pointercancel") return;

  // Toque / clic sin movimiento
  if (e.pointerType === "mouse") {
    toggleZoomAt(e.clientX, e.clientY);
  } else {
    const now = performance.now();
    const isDouble = now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40;
    lastTap = isDouble ? { t: 0, x: 0, y: 0 } : { t: now, x: e.clientX, y: e.clientY };
    if (isDouble) toggleZoomAt(e.clientX, e.clientY);
  }
}
zStage.addEventListener("pointerup", endPointer);
zStage.addEventListener("pointercancel", endPointer);

function toggleZoomAt(x, y) {
  if (z.s > 1.01) resetZoom(true);
  else zoomAt(Z_STEP, x, y);
}

window.addEventListener("resize", () => {
  if (!zoom.open) return;
  clampZoom();
  applyZoom(false);
});
