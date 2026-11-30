// Reusable, original, line-based SVG motifs. Each returns an SVG string.
// Colours come from CSS variables so theme.css controls everything.
const C = {
  text: 'var(--text)', accent: 'var(--accent)', hi: 'var(--highlight)', tint: 'var(--tint)',
  deep: 'var(--deep)', gold: 'var(--gold)', bg: 'var(--bg)',
};
const svg = (vb, body, cls = '', label = '') =>
  `<svg class="motif ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${body}</svg>`;

/** Stylised Ganesha mark — crown, ears, trunk, tilak. */
export function ganesha(cls = '') {
  return svg('0 0 200 200', `
    <g fill="none" stroke="${C.gold}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <path class="draw" d="M78 46 L86 22 L93 34 L100 10 L107 34 L114 22 L122 46 Z"/>
      <path class="draw" d="M74 46 H126 V54 H74 Z"/>
      <circle cx="100" cy="27" r="2.5" fill="${C.deep}" stroke="none"/>
      <path class="draw" d="M74 64 C38 50 26 104 58 116 C68 119 74 108 74 98"/>
      <path class="draw" d="M126 64 C162 50 174 104 142 116 C132 119 126 108 126 98"/>
      <path class="draw" d="M74 64 C72 82 76 98 90 104 M126 64 C128 82 124 98 110 104"/>
      <path class="draw" d="M74 58 Q100 50 126 58"/>
      <path class="draw" d="M86 76 Q90 72 94 76 M106 76 Q110 72 114 76"/>
      <path class="draw" d="M92 104 C92 130 84 142 98 156 C110 168 128 160 124 148 C121 139 110 142 113 149"/>
      <path class="draw" d="M108 104 C108 120 106 128 104 132"/>
      <path class="draw" d="M88 104 L80 116"/>
      <path class="draw" d="M50 172 C70 160 130 160 150 172 M62 182 C80 174 120 174 138 182"/>
    </g>
    <path d="M100 60 V70" stroke="${C.accent}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="74" r="3" fill="${C.deep}"/>`, cls, 'Lord Ganesha');
}

/** Diya (oil lamp) with an animatable .flame group. */
export function diya(cls = '') {
  return svg('0 0 100 100', `
    <defs><radialGradient id="dg${Math.random().toString(36).slice(2, 6)}" cx="50%" cy="70%" r="60%">
      <stop offset="0" stop-color="#FFF3C4"/><stop offset=".6" stop-color="${C.hi}"/><stop offset="1" stop-color="${C.accent}"/></radialGradient></defs>
    <g class="flame" style="transform-origin:50px 56px">
      <ellipse cx="50" cy="40" rx="20" ry="26" fill="${C.hi}" opacity=".18" class="glow"/>
      <path d="M50 20 C58 34 61 45 50 56 C39 45 42 34 50 20 Z" fill="${C.hi}"/>
      <path d="M50 32 C54 40 55 47 50 54 C45 47 46 40 50 32 Z" fill="#FFF3C4"/>
    </g>
    <path d="M12 60 Q50 98 88 60 Q72 55 50 56 Q28 55 12 60 Z" fill="${C.accent}" stroke="${C.deep}" stroke-width="2"/>
    <path d="M22 66 Q50 84 78 66" fill="none" stroke="${C.hi}" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>
    <path d="M40 82 H60 L57 92 H43 Z" fill="${C.gold}"/>`, `diya ${cls}`);
}

/** Lotus. */
export function lotus(cls = '', fill = 'var(--accent)') {
  const petal = (r, s, o) =>
    `<path transform="translate(60 70) rotate(${r}) scale(${s}) translate(-60 -70)" d="M60 70 C47 52 51 26 60 12 C69 26 73 52 60 70 Z" fill="${fill}" fill-opacity="${o}" stroke="${C.deep}" stroke-width="1.5"/>`;
  return svg('0 0 120 84', `
    ${petal(-62, 0.72, 0.35)}${petal(62, 0.72, 0.35)}${petal(-34, 0.86, 0.55)}${petal(34, 0.86, 0.55)}${petal(0, 1, 0.85)}
    <path d="M18 74 Q40 68 60 74 T102 74" fill="none" stroke="${C.tint}" stroke-width="2" stroke-linecap="round"/>`, `lotus ${cls}`);
}

/** Kalash with mango leaves and coconut. */
export function kalash(cls = '') {
  const leaves = [-50, -28, -8, 8, 28, 50]
    .map((r) => `<ellipse cx="50" cy="34" rx="6" ry="18" transform="rotate(${r} 50 52)" fill="${C.tint}" stroke="${C.text}" stroke-width="1"/>`).join('');
  return svg('0 0 100 130', `
    ${leaves}
    <circle cx="50" cy="38" r="12" fill="${C.accent}" stroke="${C.deep}" stroke-width="1.5"/>
    <path d="M44 30 Q50 26 56 30" stroke="${C.hi}" stroke-width="1.5" fill="none"/>
    <ellipse cx="50" cy="52" rx="19" ry="4.5" fill="${C.gold}"/>
    <rect x="39" y="52" width="22" height="9" fill="${C.gold}"/>
    <path d="M32 61 C8 80 14 117 50 120 C86 117 92 80 68 61 Z" fill="${C.gold}" stroke="${C.deep}" stroke-width="1.5"/>
    <path d="M22 84 Q50 96 78 84" stroke="${C.deep}" stroke-width="2" fill="none"/>
    <path d="M20 96 Q50 108 80 96" stroke="${C.hi}" stroke-width="1.5" fill="none" stroke-dasharray="1 4" stroke-linecap="round"/>
    <circle cx="50" cy="76" r="4" fill="${C.deep}"/>`, `kalash ${cls}`);
}

/** Peacock feather. */
export function peacockFeather(cls = '') {
  let barbs = '';
  for (let y = 60; y < 150; y += 7) {
    const w = 14 - (y - 60) / 9;
    barbs += `<path d="M30 ${y} q${-w} ${-6} ${-w - 4} ${-14} M30 ${y} q${w} ${-6} ${w + 4} ${-14}" stroke="${C.tint}" stroke-width="1" fill="none" opacity=".8"/>`;
  }
  return svg('0 0 60 160', `
    ${barbs}
    <path d="M30 156 Q27 100 30 44" stroke="${C.gold}" stroke-width="2" fill="none"/>
    <ellipse cx="30" cy="40" rx="21" ry="30" fill="${C.tint}" opacity=".55"/>
    <ellipse cx="30" cy="42" rx="14" ry="20" fill="${C.gold}"/>
    <ellipse cx="30" cy="44" rx="8.5" ry="12" fill="#3F6B6A"/>
    <ellipse cx="30" cy="47" rx="4" ry="6" fill="#23383B"/>`, `feather ${cls}`);
}

/** Mandap arch with pillars, dome and hanging garlands. */
export function mandapArch(cls = '') {
  let garland = '';
  for (let i = 0; i < 13; i++) {
    const x = 62 + i * 14.6;
    const y = 120 + Math.sin((i / 12) * Math.PI) * 16;
    garland += `<circle cx="${x}" cy="${y}" r="5" fill="${i % 2 ? C.accent : C.hi}"/>`;
  }
  let strings = '';
  [70, 110, 150, 190, 230].forEach((x) => {
    for (let k = 0; k < 6; k++) strings += `<circle cx="${x}" cy="${140 + k * 11}" r="3.6" fill="${k % 2 ? C.hi : C.accent}" opacity=".9"/>`;
  });
  return svg('0 0 300 300', `
    <g fill="none" stroke="${C.gold}" stroke-width="3" stroke-linejoin="round">
      <path class="draw" d="M18 98 Q150 -24 282 98 Z" fill="${C.deep}" fill-opacity=".12"/>
      <path class="draw" d="M18 98 H282 V110 H18 Z" fill="${C.gold}" fill-opacity=".3"/>
      <path class="draw" d="M28 110 V290 H50 V110 M250 110 V290 H272 V110"/>
      <path class="draw" d="M50 290 V150 Q150 66 250 150 V290"/>
      <path class="draw" d="M14 290 H286"/>
    </g>
    ${garland}${strings}
    <g transform="translate(138 7) scale(.24)">${kalashInner()}</g>`, `mandap ${cls}`);
}
function kalashInner() {
  return `<path d="M32 61 C8 80 14 117 50 120 C86 117 92 80 68 61 Z" fill="var(--gold)"/><circle cx="50" cy="44" r="14" fill="var(--accent)"/>`;
}

/** Om (ॐ) as text with a soft halo. */
export function om(cls = '') {
  return svg('0 0 100 100', `
    <circle cx="50" cy="50" r="44" fill="none" stroke="${C.gold}" stroke-width="1.5" stroke-dasharray="2 6" stroke-linecap="round"/>
    <text x="50" y="68" text-anchor="middle" font-size="56" font-family="var(--font-deva)" fill="${C.deep}">ॐ</text>`, `om ${cls}`, 'Om');
}

/** Marigold toran (door garland) — width in flowers. */
export function toran(count = 15, cls = '') {
  const w = count * 30;
  let s = `<path d="M0 8 H${w}" stroke="${C.gold}" stroke-width="2"/>`;
  for (let i = 0; i < count; i++) {
    const x = 15 + i * 30;
    s += `<path d="M${x - 15} 8 Q${x} 26 ${x + 15} 8" fill="none" stroke="${C.tint}" stroke-width="2"/>`;
    s += `<circle cx="${x}" cy="17" r="8" fill="${i % 2 ? C.accent : C.hi}"/><circle cx="${x}" cy="17" r="3" fill="${C.deep}" opacity=".5"/>`;
    if (i % 2 === 0) {
      s += `<path d="M${x} 26 v14" stroke="${C.tint}" stroke-width="1.5"/>`;
      for (let k = 0; k < 3; k++) s += `<circle cx="${x}" cy="${44 + k * 10}" r="4.5" fill="${k % 2 ? C.accent : C.hi}"/>`;
      s += `<path d="M${x - 4} 76 L${x} 84 L${x + 4} 76 Z" fill="${C.tint}"/>`;
    }
  }
  return svg(`0 0 ${w} 90`, s, `toran ${cls}`);
}

/** Paisley (keri / mango) — a staple of mehendi and textiles. */
export function paisley(cls = '') {
  return svg('0 0 80 110', `
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <path class="draw" d="M40 104 C10 100 6 60 26 40 C40 26 52 18 50 4 C70 20 76 56 66 80 C60 96 52 104 40 104 Z"/>
      <path class="draw" d="M40 94 C20 90 18 64 32 50 C42 40 50 34 52 24 C62 40 64 62 58 76 C54 86 48 94 40 94 Z"/>
      <path class="draw" d="M42 82 C34 80 32 70 38 64 C44 58 50 62 48 70 C47 76 44 80 42 82"/>
    </g>`, `paisley ${cls}`);
}

/** Mehendi mandala — every line is a .draw path for scroll-driven stroke drawing. */
export function mehendiMandala(cls = '') {
  const cx = 200, cy = 200;
  let p = '';
  const ring = (r) => `<circle class="draw" cx="${cx}" cy="${cy}" r="${r}"/>`;
  p += ring(14) + ring(30) + ring(70) + ring(118) + ring(170);
  // inner petals
  for (let i = 0; i < 12; i++) {
    p += `<path class="draw" transform="rotate(${i * 30} ${cx} ${cy})" d="M${cx} ${cy - 30} C${cx - 14} ${cy - 46} ${cx - 10} ${cy - 62} ${cx} ${cy - 70} C${cx + 10} ${cy - 62} ${cx + 14} ${cy - 46} ${cx} ${cy - 30} Z"/>`;
    p += `<path class="draw" transform="rotate(${i * 30} ${cx} ${cy})" d="M${cx} ${cy - 38} V${cy - 60}"/>`;
  }
  // scallops
  for (let i = 0; i < 24; i++) {
    const a1 = (i / 24) * Math.PI * 2, a2 = ((i + 1) / 24) * Math.PI * 2, am = (a1 + a2) / 2;
    const r = 70, ro = 92;
    p += `<path class="draw" d="M${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} Q${cx + ro * Math.cos(am)} ${cy + ro * Math.sin(am)} ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)}"/>`;
  }
  // big petals with paisley curls
  for (let i = 0; i < 8; i++) {
    p += `<g transform="rotate(${i * 45} ${cx} ${cy})">
      <path class="draw" d="M${cx} ${cy - 118} C${cx - 30} ${cy - 132} ${cx - 26} ${cy - 160} ${cx} ${cy - 170} C${cx + 26} ${cy - 160} ${cx + 30} ${cy - 132} ${cx} ${cy - 118} Z"/>
      <path class="draw" d="M${cx} ${cy - 128} C${cx - 12} ${cy - 136} ${cx - 10} ${cy - 150} ${cx} ${cy - 156} C${cx + 10} ${cy - 150} ${cx + 12} ${cy - 136} ${cx} ${cy - 128}"/>
      <path class="draw" d="M${cx + 30} ${cy - 104} q 14 -10 6 -22 q -8 -6 -12 2"/>
    </g>`;
  }
  // dots ring
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    p += `<circle class="dot" cx="${cx + 104 * Math.cos(a)}" cy="${cy + 104 * Math.sin(a)}" r="2.2"/>`;
  }
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    p += `<circle class="dot" cx="${cx + 182 * Math.cos(a)}" cy="${cy + 182 * Math.sin(a)}" r="3"/>`;
  }
  return svg('0 0 400 400', `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${p}</g>`, `mandala ${cls}`);
}

/** Groom on a decorated ghodi (mare). */
export function ghodi(cls = '') {
  return svg('0 0 200 160', `
    <g fill="${C.deep}">
      <path d="M40 78 C40 62 60 58 90 60 L128 60 C138 48 145 33 155 26 L161 16 L165 27 C175 31 185 41 188 49 C190 55 184 57 178 53 L168 49 C164 59 158 71 152 79 C150 93 146 99 140 101 L143 140 L136 140 L132 105 C118 107 92 107 77 105 L71 140 L64 140 L62 103 C55 99 50 95 48 88 C40 94 31 108 26 120 C29 100 33 88 40 78 Z"/>
      <path d="M148 94 L153 138 L146 138 L141 101 Z M57 96 L54 138 L61 138 L67 103 Z"/>
    </g>
    <path d="M78 60 C88 76 120 78 132 62 L130 86 C114 96 92 96 80 88 Z" fill="${C.accent}"/>
    <path d="M80 88 C92 96 114 96 130 86" stroke="${C.hi}" stroke-width="3" fill="none" stroke-dasharray="1 5" stroke-linecap="round"/>
    <path d="M160 18 L156 2 L166 12 Z" fill="${C.hi}"/>
    <g fill="${C.deep}">
      <path d="M96 60 C94 46 98 34 106 30 C114 34 116 46 114 60 Z"/>
      <circle cx="106" cy="22" r="7"/>
    </g>
    <path d="M98 18 Q106 6 114 18 Q106 14 98 18 Z" fill="${C.hi}"/>
    <path d="M114 12 Q122 4 118 0" stroke="${C.hi}" stroke-width="2" fill="none"/>
    <path d="M99 22 V34 M103 23 V36 M109 23 V36 M113 22 V34" stroke="${C.hi}" stroke-width="1.2"/>`, `ghodi ${cls}`, 'Groom arriving on a decorated mare');
}

/** A simple dancing baraati figure. variant changes arm pose. */
export function baraati(variant = 0, color = 'var(--text)') {
  const arms = [
    'M30 40 L14 22 M30 40 L46 22',
    'M30 40 L12 34 M30 40 L46 18',
    'M30 40 L14 18 M30 40 L48 36',
  ][variant % 3];
  return svg('0 0 60 120', `
    <circle cx="30" cy="20" r="9" fill="${color}"/>
    <path d="M21 16 Q30 4 39 16 Z" fill="${variant % 2 ? C.hi : C.accent}"/>
    <path d="M22 34 H38 L44 82 H16 Z" fill="${color}"/>
    <path d="${arms}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
    <path d="M24 82 L20 114 M36 82 L42 114" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`, 'baraati');
}

/** Dhol / dholak. */
export function dholak(cls = '') {
  let ropes = '';
  for (let i = 0; i < 9; i++) ropes += `<path d="M${30 + i * 15} 22 L${37 + i * 15} 78" stroke="${C.hi}" stroke-width="1.6"/>`;
  return svg('0 0 200 100', `
    <path d="M24 18 Q100 4 176 18 Q190 50 176 82 Q100 96 24 82 Q10 50 24 18 Z" fill="${C.accent}" stroke="${C.deep}" stroke-width="2"/>
    ${ropes}
    <ellipse cx="22" cy="50" rx="9" ry="32" fill="${C.bg}" stroke="${C.deep}" stroke-width="2"/>
    <ellipse cx="178" cy="50" rx="9" ry="32" fill="${C.bg}" stroke="${C.deep}" stroke-width="2"/>`, `dholak ${cls}`);
}

/** Doli (bridal palanquin). */
export function doli(cls = '') {
  let scallop = '';
  for (let i = 0; i < 8; i++) scallop += `<path d="M${70 + i * 12.5} 46 q6.25 10 12.5 0" fill="${C.hi}"/>`;
  return svg('0 0 240 150', `
    <path d="M4 66 H236" stroke="${C.text}" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 46 Q120 -10 180 46 Z" fill="${C.deep}" stroke="${C.gold}" stroke-width="2.5"/>
    <path d="M120 10 V0" stroke="${C.gold}" stroke-width="3"/><circle cx="120" cy="0" r="4" fill="${C.gold}"/>
    <rect x="68" y="46" width="104" height="70" rx="4" fill="${C.accent}" stroke="${C.gold}" stroke-width="2.5"/>
    ${scallop}
    <path d="M90 60 Q120 70 150 60 V114 H90 Z" fill="${C.deep}" opacity=".55"/>
    <path d="M86 60 V114 M154 60 V114" stroke="${C.gold}" stroke-width="2"/>
    <path d="M68 116 H172" stroke="${C.gold}" stroke-width="4"/>
    <circle cx="80" cy="128" r="4" fill="${C.hi}"/><circle cx="160" cy="128" r="4" fill="${C.hi}"/>`, `doli ${cls}`, 'Bridal doli');
}

/** Three-tier wedding cake. */
export function cake(cls = '') {
  return svg('0 0 160 170', `
    <rect x="20" y="110" width="120" height="44" rx="6" fill="${C.bg}" stroke="${C.gold}" stroke-width="2.5"/>
    <rect x="38" y="70" width="84" height="40" rx="6" fill="${C.bg}" stroke="${C.gold}" stroke-width="2.5"/>
    <rect x="54" y="38" width="52" height="32" rx="6" fill="${C.bg}" stroke="${C.gold}" stroke-width="2.5"/>
    <path d="M20 122 Q35 132 50 122 T80 122 T110 122 T140 122" stroke="${C.accent}" stroke-width="2" fill="none"/>
    <path d="M38 82 Q52 90 66 82 T94 82 T122 82" stroke="${C.accent}" stroke-width="2" fill="none"/>
    <path d="M10 156 H150" stroke="${C.deep}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="80" cy="26" r="9" fill="${C.accent}"/><circle cx="70" cy="30" r="6" fill="${C.hi}"/><circle cx="90" cy="30" r="6" fill="${C.hi}"/>`, `cake ${cls}`);
}

/** Tilak mark (U-shape with red dot). */
export function tilak(cls = '') {
  return svg('0 0 60 80', `
    <path d="M18 10 C18 46 24 58 30 58 C36 58 42 46 42 10" fill="none" stroke="${C.hi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 18 V48" stroke="${C.deep}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="30" cy="66" r="6" fill="${C.deep}"/>`, `tilak ${cls}`);
}

/** Corner flourish for card frames. */
export function corner(cls = '') {
  return svg('0 0 100 100', `
    <g fill="none" stroke="${C.gold}" stroke-width="2" stroke-linecap="round">
      <path d="M4 96 V30 Q4 4 30 4 H96"/>
      <path d="M14 96 V36 Q14 14 36 14 H96" opacity=".6"/>
      <path d="M24 40 Q24 24 40 24 Q50 24 50 34 Q50 42 42 42 Q36 42 36 36"/>
    </g>
    <circle cx="40" cy="36" r="3" fill="${C.accent}"/>`, `corner ${cls}`);
}

export const iconFor = {
  tilak, haldi: (c) => lotus(c, 'var(--haldi)'), mehendi: paisley, sangeet: dholak,
  baraat: ghodi, mandap: mandapArch, vidaai: doli, reception: cake, diya, lotus,
};
