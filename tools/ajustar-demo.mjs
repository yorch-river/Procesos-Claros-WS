/**
 * Ajusta el HTML del portal de procesos (el que genera el Wiki LLM) a las
 * reglas de diseño del sitio y lo deja en public/demo/mapa-operativo.html.
 *
 *   node tools/ajustar-demo.mjs <portal.html> [salida]
 *
 * Qué cambia: acento azul petróleo, nada de ocre/naranjo/café, sin cursivas,
 * íconos SVG en vez de emojis, sin el formulario falso "Reportar ajuste",
 * zoom permitido en el celular, noindex + canónica a /mapa-operativo y la
 * franja que avisa que la empresa es ficticia.
 *
 * Las reglas buscan patrones, no líneas exactas, para que sigan sirviendo con
 * versiones nuevas del portal. Al final revisa que no quede nada prohibido y
 * que el JavaScript siga siendo válido; si algo falla, no escribe la salida.
 */
import fs from "node:fs";
import vm from "node:vm";

const [src, dst = "public/demo/mapa-operativo.html"] = process.argv.slice(2);
if (!src) {
  console.error("Uso: node tools/ajustar-demo.mjs <portal.html> [salida]");
  process.exit(1);
}
let h = fs.readFileSync(src, "utf8");

/** Reemplaza y exige que el patrón exista (para no fallar en silencio). */
function rep(a, b) {
  const antes = h;
  h = typeof a === "string" ? h.split(a).join(b) : h.replace(a, b);
  if (h === antes) throw new Error(`Patrón no encontrado: ${String(a).slice(0, 90)}`);
}
/** Igual, pero el patrón puede no estar en esta versión. */
function repSiExiste(a, b) {
  h = typeof a === "string" ? h.split(a).join(b) : h.replace(a, b);
}

// --- Cabecera: zoom, indexación y título ---------------------------------
rep(/,\s*maximum-scale=1(\.0)?,\s*user-scalable=no/, "");
rep(
  /<title>[^<]*<\/title>/,
  `<title>Demo · Mapa operativo de una distribuidora ficticia · Procesos Claros</title>
<meta name="robots" content="noindex, follow" />
<link rel="canonical" href="https://www.procesosclaros.cl/mapa-operativo" />`,
);

// --- Colores --------------------------------------------------------------
// Acento del sitio; "brecha" y bases de datos en magenta en vez de ocre;
// documentos en azul pizarra en vez de naranjo; cafés pasan a gris.
const colores = {
  "#1f5f6b": "#0E5A66",
  "#164852": "#0A444D",
  "#e3eff1": "#E2EFF1",
  "#0f4c5c": "#0A444D",
  "#b7791f": "#A3366F",
  "#fdf5e6": "#F8EAF2",
  "#e6c68a": "#E3B5CD",
  "#8c5a12": "#7E2855",
  "#c2410c": "#3D5A99",
  "#fff7ed": "#EDF1F8",
  "#92400e": "#334155",
  "#fffbeb": "#F7F9FA",
  "rgba(22,72,82,0.86)": "rgba(10,68,77,0.88)",
};
for (const [de, a] of Object.entries(colores)) {
  h = h.replace(new RegExp(de.replace(/[()|.]/g, "\\$&"), "gi"), a);
}
// Las etiquetas de conteo del mapa van en el acento, no en el color de "brecha".
repSiExiste(/(\.n0-card-pill \{[^}]*background:\s*)var\(--amber\)/, "$1var(--accent)");

// --- Sin cursivas -----------------------------------------------------------
h = h.replace(/font-style:\s*italic;?/g, "border-left: 3px solid var(--accent); padding-left: 9px;");

// --- Sin el formulario falso ---------------------------------------------
h = h.replace(/<button[^>]*openReportModal\([^)]*\)[^>]*>Reportar ajuste<\/button>/g, "");

// --- Íconos SVG en vez de emojis -------------------------------------------
const svg = (p) =>
  `<svg class="ic" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  search: svg(`<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/>`),
  info: svg(`<circle cx="8" cy="8" r="6.2"/><path d="M8 7.2v4M8 4.8v.1"/>`),
  menu: svg(`<path d="M2.5 4h11M2.5 8h11M2.5 12h11"/>`),
  data: svg(`<ellipse cx="8" cy="3.8" rx="5" ry="1.8"/><path d="M3 3.8v8.4c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V3.8M3 8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8"/>`),
  doc: svg(`<path d="M4 1.8h5.2L12 4.6v9.6H4z"/><path d="M9 1.8v3h3M6 8h4M6 10.8h4"/>`),
  event: svg(`<path d="M9 1.5 3.5 9H8l-1 5.5L12.5 7H8z"/>`),
  map: svg(`<path d="M1.8 3.5 6 2l4 1.5 4.2-1.5v10.5L10 14l-4-1.5-4.2 1.5zM6 2v10.5M10 3.5V14"/>`),
  net: svg(`<circle cx="8" cy="3" r="1.8"/><circle cx="3" cy="12" r="1.8"/><circle cx="13" cy="12" r="1.8"/><path d="M7 4.5 4 10.4M9 4.5l3 5.9M4.8 12h6.4"/>`),
  macro: svg(`<rect x="2.5" y="2.5" width="11" height="11" rx="2" transform="rotate(45 8 8)"/>`),
};
const emojiAIcono = { "🔍": "search", "ℹ": "info", "☰": "menu", "🗄": "data", "📄": "doc", "⚡": "event", "🗺": "map", "🕸": "net", "🔷": "macro" };
const EMOJI = "(?:🔍|ℹ|☰|🗄|📄|⚡|🗺|🕸|🔷)\\uFE0F?";

// Cabecera fija (HTML plano, fuera de JavaScript).
h = h.replace(new RegExp(`(<(?:button|span)[^>]*(?:mobile-icon-btn|search-icon)[^>]*>)(${EMOJI})`, "g"), (_, tag, e) => tag + ICON[emojiAIcono[e.replace("️", "")]]);

// Marcadores de tipo de tarea en el diagrama BPMN, dibujados en SVG.
repSiExiste(
  /const icon = n\.type === "userTask" \? "👤" : n\.type === "serviceTask" \? "⚙️" : n\.type === "manualTask" \? "✋" : "";\s*if \(icon\) svg \+= `<text x="\$\{b\.x \+ 7\}" y="\$\{b\.y \+ 15\}" font-size="11">\$\{icon\}<\/text>`;/,
  `const mk = n.type === "userTask" ? '<circle cx="6" cy="4" r="2.6"/><path d="M1.2 11.5c0-2.8 2.1-4.4 4.8-4.4s4.8 1.6 4.8 4.4z"/>' : n.type === "serviceTask" ? '<circle cx="6" cy="6" r="2"/><path d="M6 .8v2M6 9.2v2M.8 6h2M9.2 6h2M2.3 2.3l1.4 1.4M8.3 8.3l1.4 1.4M2.3 9.7l1.4-1.4M8.3 3.7l1.4-1.4"/>' : n.type === "manualTask" ? '<path d="M1.5 7V4.5h1.6V2.2h1.6v-.4h1.6v.4h1.6v1.5h1.5v4.6C9.4 10.4 8 11.6 6 11.6H4.5C2.6 11.6 1.5 10 1.5 8z"/>' : "";
      if (mk) svg += \`<g transform="translate(\${b.x + 7},\${b.y + 6})" fill="none" stroke="#475569" stroke-width="1.1" stroke-linejoin="round">\${mk}</g>\`;`,
);

// Dentro de <text> de SVG no cabe otro SVG: ahí el emoji se quita sin más.
h = h.replace(/<text[^>]*>[^<]*<\/text>/g, (t) => t.replace(new RegExp(`${EMOJI} ?`, "g"), ""));

// En JavaScript: "🗄️" entre comillas pasa a ser la expresión ICON.data;
// suelto dentro de un template literal pasa a ser ${ICON.data}.
h = h.replace(new RegExp(`"(${EMOJI}) ?"`, "g"), (_, e) => `ICON.${emojiAIcono[e.replace("️", "")]}`);
h = h.replace(new RegExp(EMOJI, "g"), (e) => "${ICON." + emojiAIcono[e.replace("️", "")] + "}");

rep("<script>", `<script>\nconst ICON = ${JSON.stringify(Object.fromEntries(Object.entries(ICON).filter(([k]) => !["search", "info", "menu"].includes(k))))};`);

// --- Franja "empresa ficticia" y estilos de los íconos -----------------------
rep(
  "</style>",
  `svg.ic { flex-shrink: 0; vertical-align: -2px; }
.search-icon { display: flex; font-size: 0; }
.rel-chip { display: inline-flex; align-items: center; gap: 4px; }
.demo-bar { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 7px 16px; background: #0B0D0F; color: #E6E8EA; font-size: 12.5px; }
.demo-bar a { color: #7FC4CC; font-weight: 600; text-decoration: none; white-space: nowrap; }
.demo-bar a:hover { text-decoration: underline; }
@media (max-width: 680px) { .demo-bar { padding: 6px 10px; font-size: 11.5px; } .demo-bar .demo-long { display: none; } }
</style>`,
);
rep(
  /<body>\s*/,
  `<body>
<div class="demo-bar"><span><strong>Demo:</strong> Distribuidora Andina es una empresa ficticia<span class="demo-long">. Los datos son de ejemplo.</span></span><a href="/mapa-operativo">← Volver a Procesos Claros</a></div>
`,
);

// --- Revisión final -------------------------------------------------------
const problemas = [];
// La estrella ★ (dato clave) es tipográfica, no emoji: se mantiene.
const quedan = h.match(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{2604}\u{2606}-\u{26FF}\u{2139}\u{FE0F}]/gu);
if (quedan) problemas.push(`emojis: ${[...new Set(quedan)].join(" ")}`);
if (/italic/i.test(h)) problemas.push("cursiva");
for (const c of ["#b7791f", "#c2410c", "#fff7ed", "#92400e", "#1f5f6b", "#8c5a12"]) {
  if (h.toLowerCase().includes(c)) problemas.push(`color ${c}`);
}
if (/Reportar ajuste<\/button>/.test(h)) problemas.push("botón Reportar ajuste");
for (const [, js] of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  try {
    new vm.Script(js);
  } catch (e) {
    problemas.push(`JavaScript inválido: ${e.message}`);
  }
}
if (problemas.length) {
  console.error("No se escribió la salida. Quedan problemas:\n- " + problemas.join("\n- "));
  process.exit(1);
}
fs.writeFileSync(dst, h);
console.log(`Listo: ${dst} (${Math.round(h.length / 1024)} KB)`);
