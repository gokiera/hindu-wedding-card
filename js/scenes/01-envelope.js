import { $ } from '../utils.js';

// Scene 01 — sealed envelope; scrolling cracks the wax seal and lifts the flap.
export default function init(section, { config, motifs, pinTimeline }) {
  const { couple } = config;
  section.innerHTML = `
    <div class="stage envelope-stage">
      <p class="eyebrow env-caption">A letter of love, sealed with blessings</p>
      <div class="envelope">
        <div class="env-back"></div>
        <div class="env-letter">
          <span class="script">${couple.groom.replace(/\[|\]/g, '')[0] || 'G'} &amp; ${couple.bride.replace(/\[|\]/g, '')[0] || 'B'}</span>
        </div>
        <div class="env-front"></div>
        <div class="env-flap"><div class="env-flap-inner"></div></div>
        <div class="seal">
          <div class="seal-half left">${motifs.om('seal-om')}</div>
          <div class="seal-half right">${motifs.om('seal-om')}</div>
        </div>
      </div>
      <p class="env-to">To our dearest family &amp; friends</p>
    </div>`;

  const tl = pinTimeline(section, config.timings.envelope);
  tl.from('.envelope', { y: 120, rotate: -6, scale: 0.85, opacity: 0, duration: 1 })
    .from('.env-caption, .env-to', { opacity: 0, y: 20, duration: 0.6 }, 0.3)
    .to('.seal', { scale: 1.12, duration: 0.3 })
    .to('.seal-half.left', { xPercent: -70, rotate: -35, opacity: 0, duration: 0.8 }, '>')
    .to('.seal-half.right', { xPercent: 70, rotate: 35, opacity: 0, duration: 0.8 }, '<')
    .to('.env-flap', { rotateX: 180, duration: 1 }, '-=0.3')
    .set('.env-flap', { zIndex: 0 })
    .to('.env-letter', { yPercent: -55, duration: 1 })
    .to('.env-to, .env-caption', { opacity: 0, duration: 0.4 }, '<')
    .to('.envelope', { y: '40vh', opacity: 0, duration: 1 }, '+=0.2');
  return tl;
}
