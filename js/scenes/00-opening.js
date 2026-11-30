import { prepDraw, $, $$ } from '../utils.js';

// Scene 00 — Shree Ganeshaya Namah. Ganesha mark draws itself on load, diyas flicker.
export default function init(section, { gsap, config, motifs, pinTimeline, music, scrollTo, reduced }) {
  const { invitation, couple } = config;
  section.innerHTML = `
    <div class="stage opening">
      <div class="toran-wrap">${motifs.toran(24)}</div>
      <div class="opening-inner">
        <div class="ganesha-wrap">${motifs.ganesha()}</div>
        <p class="blessing deva gold-text">${invitation.blessing}</p>
        <p class="eyebrow">${invitation.blessingLatin}</p>
        <p class="shloka deva">${invitation.shloka}</p>
        <h1 class="opening-title"><span class="script">Shubh Vivah</span></h1>
        <p class="opening-names">${couple.groom} <span class="amp">&amp;</span> ${couple.bride}</p>
        <button class="open-btn" type="button">
          ${motifs.diya('mini')}<span>Open the invitation</span>
        </button>
        <p class="scroll-hint" aria-hidden="true">scroll gently <span>↓</span></p>
      </div>
      <div class="diya-row left">${motifs.diya()}${motifs.diya()}</div>
      <div class="diya-row right">${motifs.diya()}${motifs.diya()}</div>
    </div>`;

  $('.open-btn', section).addEventListener('click', () => {
    music.play();
    scrollTo('#scene-01-envelope', 0.45);
  });

  // Diya flames flicker forever (cheap, transform-only)
  $$('.flame', section).forEach((f, i) => {
    gsap.to(f, { scaleY: 1.12, scaleX: 0.92, rotate: gsap.utils.random(-4, 4), duration: gsap.utils.random(0.35, 0.6),
      repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.13 });
  });

  // Intro on load (not scroll): Ganesha draws, text rises
  const paths = prepDraw($('.ganesha-wrap', section));
  if (!reduced) {
    const intro = gsap.timeline({ delay: 0.3 });
    intro.from('.toran-wrap', { yPercent: -100, duration: 1.4, ease: 'power3.out' })
      .to(paths, { strokeDashoffset: 0, duration: 2.6, stagger: 0.08, ease: 'power2.inOut' }, 0.4)
      .from('.opening .blessing, .opening .eyebrow, .opening .shloka', { y: 24, opacity: 0, duration: 1.2, stagger: 0.2, ease: 'power3.out' }, 1.6)
      .from('.opening-title, .opening-names, .open-btn, .scroll-hint', { y: 30, opacity: 0, duration: 1.2, stagger: 0.15, ease: 'power3.out' }, 2.4)
      .from('.diya-row .diya', { y: 40, opacity: 0, duration: 1, stagger: 0.15, ease: 'back.out(1.6)' }, 1.2);
  } else {
    paths.forEach((p) => (p.style.strokeDashoffset = 0));
  }

  // Scroll: everything lifts away softly as the envelope approaches
  const tl = pinTimeline(section, config.timings.opening);
  tl.to('.opening-inner', { yPercent: -18, opacity: 0, scale: 0.94 }, 0.2)
    .to('.diya-row.left', { xPercent: -60, opacity: 0 }, 0.2)
    .to('.diya-row.right', { xPercent: 60, opacity: 0 }, 0.2)
    .to('.toran-wrap', { yPercent: -100 }, 0.4);
  return tl;
}
