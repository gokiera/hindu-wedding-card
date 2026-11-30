import { findEvent, rand, $$ } from '../utils.js';

// Scene 11 — Reception: fairy lights twinkle, the cake rises, sparkles fall. Lively but warm.
export default function init(section, { gsap, config, events, motifs, pinTimeline, reduced }) {
  const ev = findEvent(events, 'reception');
  const { couple } = config;
  const strands = [0, 1, 2].map((s) =>
    `<div class="strand s${s}">${Array.from({ length: 18 }, (_, i) => `<span class="fairy" style="--i:${i}"></span>`).join('')}</div>`).join('');
  const sparkles = Array.from({ length: 40 }, () =>
    `<span class="sparkle" style="left:${rand(0, 100)}%;top:${rand(-20, 10)}%"></span>`).join('');
  section.innerHTML = `
    <div class="stage reception-stage">
      ${strands}
      <div class="sparkles" aria-hidden="true">${sparkles}</div>
      <div class="reception-inner">
        <div class="cake-wrap">${motifs.cake()}</div>
        <div class="reception-text">
          <h2 class="scene-title"><span class="eyebrow">Celebrate with</span><span class="script big">Reception</span></h2>
          <p class="reception-names"><span class="script gold-text">${couple.groom}</span> &amp; <span class="script gold-text">${couple.bride}</span></p>
          <p class="scene-line">An evening of dinner, music and celebration with the newlyweds.</p>
          ${ev.date ? `<p class="scene-meta">${ev.date} · ${ev.time}<br>${ev.venue}</p><p class="scene-dress">Dress code: ${ev.dressCode}</p>` : ''}
        </div>
      </div>
    </div>`;

  if (!reduced) {
    $$('.fairy', section).forEach((f) =>
      gsap.to(f, { opacity: 0.35, duration: rand(0.6, 1.6), repeat: -1, yoyo: true, ease: 'sine.inOut', delay: rand(0, 2) }));
  }

  const tl = pinTimeline(section, config.timings.reception);
  tl.fromTo('.reception-stage', { backgroundColor: '#F6EFE4' }, { backgroundColor: '#2E1A17', duration: 0.6 })
    .from('.strand', { yPercent: -120, stagger: 0.12, duration: 0.6 }, 0.1)
    .from('.cake-wrap', { y: 200, opacity: 0, duration: 0.8, ease: 'back.out(1.4)' }, 0.4)
    .from('.reception-text > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.5 }, 0.6)
    .fromTo('.reception-stage .sparkle', { y: 0, opacity: 0 }, { y: () => rand(70, 120) + 'vh', opacity: 1, duration: 1.6, stagger: 0.02 }, 0.3);
  return tl;
}
