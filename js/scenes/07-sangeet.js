import { findEvent, rand, $$ } from '../utils.js';

// Scene 07 — Sangeet: evening falls, the dholak beats, notes float up and loved ones dance.
export default function init(section, { gsap, config, events, motifs, pinTimeline, reduced }) {
  const ev = findEvent(events, 'sangeet');
  const notes = Array.from({ length: 18 }, (_, i) =>
    `<span class="note" style="left:${rand(5, 95)}%;font-size:${rand(1.2, 2.6)}rem">${['♪', '♫', '♩', '♬'][i % 4]}</span>`).join('');
  const dancers = [0, 1, 2, 1, 0, 2].map((v, i) =>
    `<div class="dancer" style="--i:${i}">${motifs.baraati(v, i % 2 ? '#F0D9B5' : '#E8B98A')}</div>`).join('');
  section.innerHTML = `
    <div class="stage sangeet-stage">
      <div class="beam b1"></div><div class="beam b2"></div><div class="beam b3"></div>
      <div class="notes" aria-hidden="true">${notes}</div>
      <div class="sangeet-text">
        <h2 class="scene-title"><span class="eyebrow">An evening of</span><span class="script big">Sangeet</span></h2>
        <p class="scene-line">Music, dance &amp; a thousand happy memories.</p>
        ${ev.date ? `<p class="scene-meta">${ev.date} · ${ev.time}<br>${ev.venue}</p><p class="scene-dress">Dress code: ${ev.dressCode}</p>` : ''}
      </div>
      <div class="dholak-wrap">${motifs.dholak()}</div>
      <div class="dancers">${dancers}</div>
    </div>`;

  // gentle continuous dance (independent of scroll)
  if (!reduced) {
    $$('.dancer', section).forEach((d, i) =>
      gsap.to(d, { y: -10, rotate: i % 2 ? 6 : -6, duration: 0.45, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.12 }));
    gsap.to($$('.dholak-wrap', section), { scale: 1.04, duration: 0.3, repeat: -1, yoyo: true, ease: 'power1.inOut' });
  }

  const tl = pinTimeline(section, config.timings.sangeet);
  tl.fromTo('.sangeet-stage', { backgroundColor: '#F6EFE4' }, { backgroundColor: '#3A1F1A', duration: 0.8 })
    .from('.beam', { opacity: 0, rotate: (i) => [-25, 0, 25][i], duration: 0.8, stagger: 0.1 }, '<0.3')
    .from('.sangeet-text > *', { y: 30, opacity: 0, stagger: 0.12, duration: 0.5 }, '<')
    .from('.dholak-wrap', { y: 120, opacity: 0, duration: 0.6 }, '<0.2')
    .from('.dancer', { y: 140, opacity: 0, stagger: 0.08, duration: 0.6 }, '<0.1')
    .fromTo('.sangeet-stage .note', { y: '20vh', opacity: 0 },
      { y: () => -rand(60, 110) + 'vh', opacity: 1, rotate: () => rand(-30, 30), duration: 2, stagger: 0.04 }, 0.4)
    .to('.sangeet-stage .note', { opacity: 0, duration: 0.4 }, '-=0.4');
  return tl;
}
