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

$("nombre").textContent = CONFIG.nombre;
$("carta-texto").textContent = CONFIG.carta;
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
  scrollTo(0, 0);
  actual.focus({ preventScroll: true });
}
addEventListener("hashchange", mostrar);
mostrar();

const quieto = matchMedia("(prefers-reduced-motion: reduce)");

$("tequiero").addEventListener("click", () => {
  if (!quieto.matches) {
    $("tequiero").animate({ scale: [1, 1.08, 1, 1.05, 1] }, { duration: 800, iterations: 2 });
  }
  const audio = $("audio");
  audio.currentTime = 0;
  $("aviso").textContent = "";
  audio.play().catch(() => { $("aviso").textContent = "No se pudo reproducir el audio 🥺"; });
});

$("sobre-cumple").addEventListener("click", () => {
  $("sobre-cumple").classList.add("abriendo");
  $("sobre-cumple").disabled = true;
  setTimeout(() => {
    $("sobre-cumple").hidden = $("toca").hidden = true;
    $("carta-texto").hidden = false;
    $("carta-texto").focus({ preventScroll: true });
  }, quieto.matches ? 0 : 1600);
});

const petalos = crear("div", "", document.body);
petalos.className = "petalos";
petalos.setAttribute("aria-hidden", "true");
for (let i = 0; i < 10; i++) {
  crear("span", i % 3 ? "" : "♥", petalos).style.cssText =
    `left:${i * 10 + 3}%;animation-duration:${16 + (i * 7) % 11}s;animation-delay:-${(i * 13) % 19}s`;
}

const preview = new URLSearchParams(location.search).get("preview") === "1";

function tic() {
  const ahora = Date.now();
  pintar($("contador"), ahora - new Date(CONFIG.inicio));
  const falta = new Date(CONFIG.desbloqueo) - ahora;
  const abierta = preview || falta <= 0;
  $("cumple").hidden = !abierta;
  $("espera").hidden = abierta;
  if (abierta) {
    $("candado").textContent = "Ya puedes abrirla ✨";
  } else {
    const [dd, hh, mm, ss] = partes(falta + 999); // redondea arriba: no muestra 0 antes de abrir
    $("candado").textContent = `🔒 en ${dd}d ${hh}h ${mm}m ${ss}s`;
    pintar($("regresiva"), falta + 999);
  }
}
tic();
setInterval(tic, 1000);

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
