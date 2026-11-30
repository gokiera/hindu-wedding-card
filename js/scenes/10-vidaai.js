import { findEvent, rand } from '../utils.js';

// Scene 10 — Vidaai: at dawn the doli is carried away, rice is showered behind, and the scene fades softly.
export default function init(section, { config, events, motifs, pinTimeline }) {
  const ev = findEvent(events, 'vidaai');
  const rice = Array.from({ length: 40 }, () =>
    `<span class="grain" data-x="${rand(-180, 40)}" data-y="${rand(-150, -40)}"></span>`).join('');
  section.innerHTML = `
    <div class="stage vidaai-stage">
      <div class="sun" aria-hidden="true"></div>
      <div class="vidaai-text">
        <h2 class="scene-title"><span class="eyebrow">With tearful eyes &amp; full hearts</span><span class="script big">Vidaai</span></h2>
        <p class="scene-line">Our daughter steps into a new home, carrying our blessings with her.</p>
        ${ev.date ? `<p class="scene-meta">${ev.date} · ${ev.time}</p>` : ''}
      </div>
      <div class="doli-wrap">
        <div class="rice" aria-hidden="true">${rice}</div>
        ${motifs.doli()}
      </div>
      <div class="ground"></div>
    </div>`;

  const tl = pinTimeline(section, config.timings.vidaai);
  tl.fromTo('.vidaai-stage .sun', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1 })
    .from('.vidaai-text > *', { y: 30, opacity: 0, stagger: 0.12, duration: 0.5 }, 0.2)
    .fromTo('.doli-wrap', { x: () => -window.innerWidth * 0.2 }, { x: () => window.innerWidth * 0.55, duration: 2.6, ease: 'power1.inOut' }, 0.4)
    .fromTo('.vidaai-stage .grain', { x: 0, y: 0, opacity: 0 },
      { x: (i, el) => +el.dataset.x, y: (i, el) => +el.dataset.y, opacity: 1, duration: 0.5, stagger: 0.02, ease: 'power2.out' }, 0.6)
    .to('.vidaai-stage .grain', { y: '+=90', opacity: 0, duration: 0.5, stagger: 0.02, ease: 'power2.in' }, 1.1)
    .to('.doli-wrap', { opacity: 0, duration: 0.6 }, '-=0.6')
    .to('.vidaai-text', { opacity: 0.25, duration: 0.6 }, '<');
  return tl;
}
