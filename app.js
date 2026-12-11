const $ = (id) => document.getElementById(id);

function partes(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
}
console.assert(String(partes(90061000)) === "1,1,1,1" && String(partes(-5)) === "0,0,0,0", "partes() falla");

function pintar(el, ms) {
  el.innerHTML = partes(ms)
    .map((n, i) => `<div><b>${n}</b><span>${["días", "horas", "min", "seg"][i]}</span></div>`)
    .join("");
}

function crear(tag, texto, padre) {
  const el = document.createElement(tag);
  el.textContent = texto;
  padre.append(el);
  return el;
}

// Corazón: x = 16 sin³t, y = 13 cos t − 5 cos 2t − 2 cos 3t − cos 4t
const cx = (t) => 16 * Math.sin(t) ** 3;
const cy = (t) => 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
const PASOS = Array.from({ length: 361 }, (_, i) => (i * Math.PI) / 180);
const [minX, maxX, minY, maxY] = [Math.min(...PASOS.map(cx)), Math.max(...PASOS.map(cx)), Math.min(...PASOS.map(cy)), Math.max(...PASOS.map(cy))];
console.assert(Math.abs(maxX - 16) < 0.01 && Math.abs(minY + 17) < 0.01, "corazón mal calculado");

// Traza el corazón con su centro (ox, oy) y k píxeles por unidad
function trazar(ctx, ox, oy, k) {
  ctx.beginPath();
  PASOS.forEach((t, i) => ctx[i ? "lineTo" : "moveTo"](ox + cx(t) * k, oy - (cy(t) - (minY + maxY) / 2) * k));
  ctx.closePath();
}

// Rellena el contorno con filas diagonales: "Te amo" oscuro y corazoncitos rojos, todo recortado al contorno
function dibujarCorazon(canvas) {
  const W = Math.min(canvas.parentElement.clientWidth || 340, 340);
  const pad = 6, k = (W - 2 * pad) / (maxX - minX);
  const H = Math.ceil((maxY - minY) * k + 2 * pad);
  const dpr = devicePixelRatio || 1;
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  trazar(ctx, W / 2, H / 2, k);
  ctx.fillStyle = "#ffffff8c";
  ctx.fill();

  ctx.save();
  ctx.clip(); // desde aquí solo se pinta dentro del contorno
  ctx.translate(W / 2, H / 2);
  ctx.rotate(-Math.PI / 6);
  const fs = k * 1.5, fila = fs * 1.9, chico = fs * 0.019; // 'chico': píxeles por unidad del corazoncito (mide ~0.6·fs de ancho)
  ctx.font = `italic ${fs}px Georgia, serif`;
  ctx.textBaseline = "middle";
  const ancho = ctx.measureText("Te amo").width, hueco = fs * 0.5, paso = ancho + fs * 0.9 + 2 * hueco;
  for (let y = -H, n = 0; y < H; y += fila, n++) {
    for (let x = -W - (n % 2) * (paso / 2); x < W; x += paso) {
      ctx.fillStyle = "#4a2430d9";
      ctx.fillText("Te amo", x, y);
      trazar(ctx, x + ancho + hueco + fs * 0.2, y, chico);
      ctx.fillStyle = "#e0314f";
      ctx.fill();
    }
  }
  ctx.restore();

  trazar(ctx, W / 2, H / 2, k);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#b02e57";
  ctx.stroke();
}

const preview = new URLSearchParams(location.search).get("preview") === "1";
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
const DESBLOQUEO = new Date(CONFIG.desbloqueo);
let iniciado = false;

const petalos = crear("div", "", document.body);
petalos.className = "petalos";
petalos.setAttribute("aria-hidden", "true");
for (let i = 0; i < 10; i++) {
  crear("span", i % 3 ? "" : "♥", petalos).style.cssText =
    `left:${i * 10 + 3}%;animation-duration:${16 + (i * 7) % 11}s;animation-delay:-${(i * 13) % 19}s`;
}

// Hasta la hora de desbloqueo no existe nada más que la pantalla de espera:
// el contenido está en un <template> y las fotos ni se piden.
function iniciar() {
  iniciado = true;
  $("principal").replaceChildren($("contenido").content.cloneNode(true));

  $("nombre").textContent = CONFIG.nombre;
  $("felicidades").textContent = `Feliz cumpleaños, ${CONFIG.nombre}`;
  $("audio").src = CONFIG.audio;
  $("noche-texto").textContent = CONFIG.noche;

  // Saludo según la hora del celular: noche de 21:00 a 05:59
  const hora = new Date().getHours();
  const esNoche = hora >= 21 || hora < 6;
  $("saludo").textContent = esNoche ? "Buenas noches." : "¡Buenos días, mi amor!";
  $("saludo-frase").textContent = esNoche ? CONFIG.noche : "";

  // Una razón distinta cada día: el índice cambia con la fecha local
  const d = new Date();
  const dia = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  $("dia").textContent = CONFIG.razones[dia % CONFIG.razones.length];

  CONFIG.intro.forEach((frase, i) => {
    const p = crear("p", frase, $("frases"));
    p.className = "aparece";
    p.style.animationDelay = `${0.6 + i * 2}s`;
  });
  $("continuar").style.animationDelay = `${0.6 + CONFIG.intro.length * 2}s`;

  for (const { src, frase } of CONFIG.fotos) {
    const fig = crear("figure", "", $("galeria"));
    Object.assign(crear("img", "", fig), { src, alt: frase, loading: "lazy" });
    crear("figcaption", frase, fig);
  }

  for (const { titulo, texto } of CONFIG.cartas) {
    const det = crear("details", "", $("cartas"));
    det.className = "sobre";
    crear("summary", titulo, det);
    crear("p", texto, det);
  }

  CONFIG.razones.forEach((texto, i) => {
    const b = crear("button", "", $("razones-lista"));
    b.className = "tarjeta";
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = `<span class="interior"><span class="cara"><b>${i + 1}</b></span><span class="reverso"></span></span>`;
    b.querySelector(".reverso").textContent = texto;
    b.addEventListener("click", () => {
      const on = b.classList.toggle("volteada");
      b.setAttribute("aria-pressed", String(on));
    });
  });

  $("tequiero").addEventListener("click", () => {
    if (!quieto.matches) {
      $("tequiero").animate({ scale: [1, 1.08, 1, 1.05, 1] }, { duration: 800, iterations: 2 });
    }
    const audio = $("audio");
    audio.currentTime = 0;
    $("aviso").textContent = "";
    audio.play().catch(() => { $("aviso").textContent = "No se pudo reproducir el audio 🥺"; });
  });

  // Una pantalla por #hash: así también funciona el botón "atrás" del celular.
  // Los nombres viejos siguen funcionando.
  const ALIAS = { abrelo: "abrelo-cuando", "audio-te-quiero": "te-quiero", cumpleanos: "carta" };
  function mostrar() {
    const pedida = location.hash.slice(1);
    const id = ALIAS[pedida] || pedida;
    const pantallas = [...document.querySelectorAll(".pantalla")];
    const actual = pantallas.find((p) => p.id === id) || pantallas[0];
    for (const p of pantallas) p.hidden = p !== actual;
    if (actual.id !== "te-quiero") $("audio").pause();
    if (actual.id === "carta") dibujarCorazon($("corazon"));
    scrollTo(0, 0);
    actual.focus({ preventScroll: true });
  }
  addEventListener("hashchange", mostrar);
  addEventListener("resize", () => { if (!$("carta").hidden) dibujarCorazon($("corazon")); });
  mostrar();
}

function tic() {
  const ahora = Date.now();
  const falta = DESBLOQUEO - ahora;
  if (!iniciado && (preview || falta <= 0)) iniciar(); // fecha inválida (NaN): se queda bloqueado
  if (iniciado) pintar($("contador"), ahora - new Date(CONFIG.inicio));
  else pintar($("regresiva"), falta + 999); // redondea arriba: no muestra 0 antes de abrir
}
tic();
setInterval(tic, 1000);

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
