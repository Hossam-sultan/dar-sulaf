const TONES = {
  light: { top: "#f4cd6d", bottom: "#d99a22" },
  dark: { top: "#a1590f", bottom: "#5a2e05" },
  cream: { top: "#f7e6bb", bottom: "#dcbb6a" },
  nuts: { top: "#cf922f", bottom: "#84520c" },
};

function single(tone, label, sublabel, id) {
  const c = TONES[tone] || TONES.light;
  return `
  <defs>
    <linearGradient id="${id}-honey" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c.top}"/><stop offset="100%" stop-color="${c.bottom}"/></linearGradient>
    <linearGradient id="${id}-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity=".85"/><stop offset="55%" stop-color="#f6efdd" stop-opacity=".35"/><stop offset="100%" stop-color="#fff" stop-opacity=".65"/></linearGradient>
    <linearGradient id="${id}-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2d17a"/><stop offset="45%" stop-color="#c9a227"/><stop offset="100%" stop-color="#8f6b12"/></linearGradient>
  </defs>
  <ellipse cx="110" cy="306" rx="72" ry="9" fill="#241a10" opacity=".12"/>
  <rect x="54" y="20" width="112" height="24" rx="7" fill="url(#${id}-gold)"/>
  <g stroke="#7d5c0d" stroke-opacity=".45" stroke-width="1">
    ${[66, 78, 90, 102, 114, 126, 138, 150].map((x) => `<line x1="${x}" y1="24" x2="${x}" y2="40"/>`).join("")}
  </g>
  <rect x="54" y="20" width="112" height="6" rx="3" fill="#ffe9a8" opacity=".55"/>
  <rect x="62" y="44" width="96" height="12" fill="#e8dcc2" opacity=".9"/>
  <rect x="46" y="54" width="128" height="248" rx="26" fill="url(#${id}-glass)" stroke="#d9caa9" stroke-width="1.5"/>
  <path d="M52 118 h116 v150 a20 20 0 0 1 -20 20 h-76 a20 20 0 0 1 -20 -20 z" fill="url(#${id}-honey)"/>
  <path d="M52 118 h116 v10 h-116 z" fill="#fff" opacity=".35"/>
  ${tone === "nuts" ? `<g opacity=".85">
    <ellipse cx="76" cy="180" rx="12" ry="8" fill="#c9a06a" transform="rotate(-18 76 180)"/>
    <ellipse cx="104" cy="205" rx="13" ry="9" fill="#b98b52" transform="rotate(12 104 205)"/>
    <ellipse cx="132" cy="176" rx="11" ry="8" fill="#d6b07c" transform="rotate(-8 132 176)"/>
    <ellipse cx="94" cy="238" rx="12" ry="8" fill="#a97b45" transform="rotate(22 94 238)"/>
    <ellipse cx="128" cy="234" rx="11" ry="7" fill="#c9a06a" transform="rotate(-14 128 234)"/></g>` : ""}
  <rect x="60" y="70" width="14" height="210" rx="7" fill="#fff" opacity=".45"/>
  <rect x="150" y="86" width="8" height="170" rx="4" fill="#fff" opacity=".28"/>
  <rect x="58" y="146" width="104" height="92" rx="10" fill="#fffdf7" stroke="#e4d3ae" stroke-width="1.2"/>
  <text x="110" y="171" text-anchor="middle" font-size="13" fill="#b87210" font-family="Amiri, serif">دار سُلاف</text>
  ${label ? `<text x="110" y="196" text-anchor="middle" font-size="12" fill="#241a10" font-family="'IBM Plex Sans Arabic', sans-serif" font-weight="600">${label}</text>` : ""}
  <line x1="74" y1="206" x2="146" y2="206" stroke="#e4d3ae" stroke-width="1"/>
  <text x="110" y="224" text-anchor="middle" font-size="10.5" fill="#6b5942" font-family="'IBM Plex Sans Arabic', sans-serif">${sublabel || "نصف كيلو · 500g"}</text>`;
}

export function jarSvg(tone, label, cls = "") {
  if (tone === "bundle") {
    return `<svg viewBox="0 0 420 340" class="${cls}" role="img" aria-label="باقة العيلة">
      <g transform="translate(6 26) scale(0.78)">${single("cream", "خلطة ملكية", "نصف كيلو", "b1")}</g>
      <g transform="translate(120 6) scale(0.86)">${single("dark", "حبة البركة", "نصف كيلو", "b2")}</g>
      <g transform="translate(240 26) scale(0.78)">${single("light", "برسيم", "نصف كيلو", "b3")}</g>
    </svg>`;
  }
  const id = `j-${tone}-${Math.random().toString(36).slice(2, 8)}`;
  return `<svg viewBox="0 0 220 320" class="${cls}" role="img" aria-label="برطمان عسل">${single(tone, label, null, id)}</svg>`;
}

export function beeSvg(cls = "") {
  return `<svg viewBox="0 0 64 48" class="${cls}" aria-hidden="true">
    <g class="wing"><ellipse cx="26" cy="14" rx="11" ry="7" fill="#fff8e2" opacity=".75" transform="rotate(-18 26 14)"/></g>
    <g class="wing" style="animation-delay:.08s"><ellipse cx="38" cy="14" rx="11" ry="7" fill="#fff8e2" opacity=".75" transform="rotate(18 38 14)"/></g>
    <ellipse cx="32" cy="28" rx="15" ry="11" fill="#f2b32f"/>
    <path d="M24 18c2 7 2 13 0 20M32 17c2 8 2 14 0 22M40 18c2 7 2 13 0 20" stroke="#3b2a12" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <circle cx="49" cy="26" r="8" fill="#2b1d0e"/><circle cx="51.5" cy="24" r="1.6" fill="#fff8e2"/>
    <path d="M52 18l4-6M47 18l-1-6" stroke="#2b1d0e" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M17 26l-6 3 6 3" stroke="#2b1d0e" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  </svg>`;
}
