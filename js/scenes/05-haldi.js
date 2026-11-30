import { findEvent, rand } from '../utils.js';

// Scene 05 — Haldi: a turmeric splash floods the screen and marigold petals drift down.
export default function init(section, { config, events, motifs, pinTimeline }) {
  const ev = findEvent(events, 'haldi');
  const petals = Array.from({ length: 34 }, (_, i) =>
    `<span class="petal ${i % 3 === 0 ? 'p-orange' : i % 3 === 1 ? 'p-yellow' : 'p-white'}" style="left:${rand(0, 100)}%;--r:${rand(-180, 180)}deg;--s:${rand(0.6, 1.3)}"></span>`).join('');
  section.innerHTML = `
    <div class="stage haldi-stage">
      <div class="haldi-splash" aria-hidden="true"></div>
      <div class="petals" aria-hidden="true">${petals}</div>
      <div class="haldi-content">
        <div class="haldi-lotus">${motifs.lotus('', 'var(--haldi)')}</div>
        <h2 class="scene-title"><span class="eyebrow">Ceremony</span><span class="script big">Haldi</span></h2>
        <p class="scene-line">A touch of turmeric, a lifetime of glow.</p>
        ${ev.date ? `<p class="scene-meta">${ev.date} · ${ev.time}<br>${ev.venue}</p><p class="scene-dress">Dress code: ${ev.dressCode}</p>` : ''}
      </div>
    </div>`;

  const tl = pinTimeline(section, config.timings.haldi);
  tl.fromTo('.haldi-splash', { clipPath: 'circle(0% at 50% 55%)' }, { clipPath: 'circle(75% at 50% 55%)', duration: 1.2, ease: 'power2.in' })
    .from('.haldi-lotus', { scale: 0.3, rotate: -40, opacity: 0, duration: 0.8, ease: 'back.out(1.6)' }, '-=0.5')
    .from('.haldi-content > *:not(.haldi-lotus)', { y: 30, opacity: 0, stagger: 0.12, duration: 0.6 }, '-=0.4')
    .fromTo('.haldi-stage .petal', { y: () => -rand(10, 60) + 'vh' },
      { y: () => rand(110, 150) + 'vh', rotate: (i, el) => getComputedStyle(el).getPropertyValue('--r'), x: () => rand(-60, 60), duration: 2.4, stagger: 0.02 }, 0);
  return tl;
}
