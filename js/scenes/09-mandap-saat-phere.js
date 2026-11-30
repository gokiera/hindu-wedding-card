import { prepDraw, findEvent, $, $$ } from '../utils.js';

const VOWS = [
  ['पहला फेरा', 'We will nourish and care for each other.'],
  ['दूसरा फेरा', 'We will grow strong together — in body, mind and spirit.'],
  ['तीसरा फेरा', 'We will build our home with honesty and prosperity.'],
  ['चौथा फेरा', 'We will share every joy and every sorrow.'],
  ['पाँचवाँ फेरा', 'We will cherish our families and our children.'],
  ['छठा फेरा', 'We will walk together through every season of life.'],
  ['सातवाँ फेरा', 'We will remain friends and companions, forever.'],
];

// Scene 09 — the mandap draws itself, then the couple takes seven pheras around the sacred fire.
export default function init(section, { gsap, config, events, motifs, pinTimeline, reduced }) {
  const ev = findEvent(events, 'mandap');
  const steps = VOWS.map((_, i) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
    return `<span class="step" style="left:${50 + 44 * Math.cos(a)}%;top:${50 + 40 * Math.sin(a)}%">${i + 1}</span>`;
  }).join('');
  const vows = VOWS.map(([h, e], i) => `<div class="vow" data-i="${i}"><p class="deva vow-h">${h}</p><p class="vow-e">${e}</p></div>`).join('');
  section.innerHTML = `
    <div class="stage mandap-stage">
      <div class="mandap-text">
        <h2 class="scene-title"><span class="eyebrow">Vivah Sanskar</span><span class="script big">Mandap &amp; Saat Phere</span></h2>
        ${ev.date ? `<p class="scene-meta">${ev.date} · ${ev.time}<br>${ev.venue}</p>` : ''}
      </div>
      <div class="mandap-wrap">
        ${motifs.mandapArch()}
        <div class="agni-ring">
          ${steps}
          <div class="agni" aria-hidden="true">
            <div class="kund"></div>
            <div class="fire f1"></div><div class="fire f2"></div><div class="fire f3"></div>
          </div>
          <div class="couple-dot" aria-hidden="true"><span></span><span></span></div>
        </div>
      </div>
      <div class="vows" aria-live="polite">${vows}</div>
    </div>`;

  const paths = prepDraw($('.mandap-wrap', section));
  if (!reduced) {
    $$('.fire', section).forEach((f, i) =>
      gsap.to(f, { scaleY: 1.18, scaleX: 0.9, duration: 0.25 + i * 0.07, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
  }

  // Couple walks around the fire, along the same ellipse as the steps.
  const ring = $('.agni-ring', section);
  const dot = $('.couple-dot', section);
  const walker = { p: 0 };
  const place = () => {
    const a = walker.p * Math.PI * 2 - Math.PI / 2;
    dot.style.left = `${50 + 44 * Math.cos(a)}%`;
    dot.style.top = `${50 + 40 * Math.sin(a)}%`;
  };
  place();

  const tl = pinTimeline(section, config.timings.mandap);
  tl.from('.mandap-text > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.4 })
    .to(paths, { strokeDashoffset: 0, duration: 1.2, stagger: 0.05 }, 0)
    .from('.mandap-wrap circle', { scale: 0, transformOrigin: 'center', opacity: 0, stagger: 0.01, duration: 0.3 }, 0.6)
    .from('.agni', { scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, 1)
    .from('.step', { scale: 0, opacity: 0, stagger: 0.05, duration: 0.3 }, 1.1)
    .from(dot, { opacity: 0, duration: 0.3 }, 1.4);

  VOWS.forEach((_, i) => {
    const at = 1.7 + i;
    tl.to(walker, { p: (i + 1) / 7, duration: 0.8, onUpdate: place, ease: 'sine.inOut' }, at)
      .to(`.mandap-stage .step:nth-of-type(${i + 1})`, { backgroundColor: 'var(--highlight)', color: 'var(--deep)', scale: 1.2, duration: 0.2 }, at + 0.7)
      .fromTo(`.mandap-stage .vow[data-i="${i}"]`, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, at + 0.1);
    if (i < VOWS.length - 1) tl.to(`.mandap-stage .vow[data-i="${i}"]`, { opacity: 0, y: -16, duration: 0.25 }, at + 0.85);
  });
  tl.to(ring, { scale: 1.04, duration: 0.4 }).to({}, { duration: 0.3 });
  return tl;
}
