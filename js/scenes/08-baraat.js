import { findEvent, $$ } from '../utils.js';

// Scene 08 — Ghodi & Baraat: the groom rides in on a decorated mare, the procession dances behind.
export default function init(section, { gsap, config, events, motifs, pinTimeline, reduced }) {
  const ev = findEvent(events, 'baraat');
  const bulbs = Array.from({ length: 28 }, (_, i) => `<span class="bulb" style="--i:${i}"></span>`).join('');
  const crowd = [1, 0, 2, 1, 0, 2, 1].map((v, i) =>
    `<div class="baraati-fig" style="--i:${i}">${motifs.baraati(v, 'var(--deep)')}</div>`).join('');
  section.innerHTML = `
    <div class="stage baraat-stage">
      <div class="lights" aria-hidden="true">${bulbs}</div>
      <div class="baraat-text">
        <h2 class="scene-title"><span class="eyebrow">The groom arrives</span><span class="script big">Ghodi &amp; Baraat</span></h2>
        <p class="scene-line">With dhol, dance and the joy of the whole family.</p>
        ${ev.date ? `<p class="scene-meta">${ev.date} · ${ev.time}<br>${ev.venue}</p>` : ''}
      </div>
      <div class="procession">
        <div class="chhatri">
          <svg viewBox="0 0 80 120" aria-hidden="true"><path d="M4 40 Q40 -6 76 40 Z" fill="var(--highlight)" stroke="var(--deep)" stroke-width="2"/><path d="M4 40 q9 8 18 0 q9 8 18 0 q9 8 18 0 q9 8 18 0" fill="var(--accent)"/><path d="M40 40 V118" stroke="var(--deep)" stroke-width="3"/></svg>
        </div>
        <div class="ghodi-wrap">${motifs.ghodi()}</div>
        <div class="crowd">${crowd}</div>
      </div>
      <div class="road"></div>
    </div>`;

  if (!reduced) {
    $$('.baraati-fig', section).forEach((d, i) =>
      gsap.to(d, { y: -12, rotate: i % 2 ? 8 : -8, duration: 0.38, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.09 }));
    gsap.to($$('.ghodi-wrap', section), { y: -4, duration: 0.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  const tl = pinTimeline(section, config.timings.baraat);
  tl.from('.baraat-text > *', { y: 30, opacity: 0, stagger: 0.12, duration: 0.4 })
    .from('.baraat-stage .bulb', { opacity: 0, scale: 0, stagger: 0.02, duration: 0.2 }, 0)
    .fromTo('.procession', { x: () => window.innerWidth }, { x: () => -document.querySelector('.procession').offsetWidth, duration: 3 }, 0.2);
  return tl;
}
