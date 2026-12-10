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
$("carta").textContent = CONFIG.carta;
$("audio").src = CONFIG.audio;

CONFIG.intro.forEach((frase, i) => {
  const p = crear("p", frase, $("frases"));
  p.className = "aparece";
  p.style.animationDelay = `${0.6 + i * 2}s`;
});
$("continuar").style.animationDelay = `${0.6 + CONFIG.intro.length * 2}s`;

// Una pantalla por #hash: así también funciona el botón "atrás" del celular
function mostrar() {
  const pantallas = [...document.querySelectorAll(".pantalla")];
  const actual = pantallas.find((p) => `#${p.id}` === location.hash) || pantallas[0];
  for (const p of pantallas) p.hidden = p !== actual;
  if (actual.id !== "audio-te-quiero") $("audio").pause();
  scrollTo(0, 0);
  actual.focus({ preventScroll: true });
}
addEventListener("hashchange", mostrar);
mostrar();

const quieto = matchMedia("(prefers-reduced-motion: reduce)");

$("sobre-cumple").addEventListener("click", () => {
  $("sobre-cumple").classList.add("abriendo");
  $("sobre-cumple").disabled = true;
  setTimeout(() => {
    $("sobre-cumple").hidden = $("toca").hidden = true;
    $("carta").hidden = false;
    $("carta").focus({ preventScroll: true });
  }, quieto.matches ? 0 : 1600);
});

for (const { src, frase } of CONFIG.fotos) {
  const fig = crear("figure", "", $("galeria"));
  Object.assign(crear("img", "", fig), { src, alt: frase, loading: "lazy" });
  crear("figcaption", frase, fig);
}

for (const { titulo, texto } of CONFIG.cartas) {
  const d = crear("details", "", $("cartas"));
  d.className = "sobre";
  crear("summary", `…${titulo}`, d);
  crear("p", texto, d);
}

$("tequiero").addEventListener("click", () => {
  if (!quieto.matches) {
    $("tequiero").animate({ scale: [1, 1.08, 1, 1.05, 1] }, { duration: 800, iterations: 2 });
  }
  const audio = $("audio");
  audio.currentTime = 0;
  $("aviso").textContent = "";
  audio.play().catch(() => { $("aviso").textContent = "No se pudo reproducir el audio 🥺"; });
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
    const [d, h, m, seg] = partes(falta + 999); // redondea arriba: no muestra 0 antes de abrir
    $("candado").textContent = `🔒 en ${d}d ${h}h ${m}m ${seg}s`;
    pintar($("regresiva"), falta + 999);
  }
}
tic();
setInterval(tic, 1000);
