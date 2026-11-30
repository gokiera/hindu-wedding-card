import { findEvent } from '../utils.js';

// Scene 04 — the two families, joined by a golden thread; the tilak is applied (Roka / Tilak).
export default function init(section, { config, events, motifs, pinTimeline }) {
  const { families, couple } = config;
  const roka = findEvent(events, 'roka');
  const fam = (f, side) => `
    <div class="family ${side}">
      <p class="eyebrow">${f.label}</p>
      <p class="fam-gp">${f.grandparents}</p>
      <p class="fam-parents">${f.parents}</p>
      <p class="fam-city">${f.city}</p>
      <p class="fam-child script gold-text">${side === 'groom' ? couple.groom : couple.bride}</p>
    </div>`;
  section.innerHTML = `
    <div class="stage families-stage">
      <h2 class="scene-title"><span class="eyebrow">Roka · Tilak</span>Two families, one blessing</h2>
      <div class="families-row">
        ${fam(families.groom, 'groom')}
        <div class="tilak-center">
          <svg class="thread" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 30 C80 -10 120 70 200 30 C280 -10 320 70 400 30" fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
          <div class="tilak-icon">${motifs.tilak()}</div>
          <span class="tilak-dot" aria-hidden="true"></span>
        </div>
        ${fam(families.bride, 'bride')}
      </div>
      ${roka.date ? `<p class="scene-meta">${roka.name} · ${roka.date} · ${roka.time}</p>` : ''}
    </div>`;

  const thread = section.querySelector('.thread path');
  const len = thread.getTotalLength();
  thread.style.strokeDasharray = len;
  thread.style.strokeDashoffset = len;

  const tl = pinTimeline(section, config.timings.families);
  tl.from('.families-stage .scene-title', { y: 40, opacity: 0, duration: 0.6 })
    .from('.family.groom', { xPercent: -40, opacity: 0, duration: 0.9 }, '<0.2')
    .from('.family.bride', { xPercent: 40, opacity: 0, duration: 0.9 }, '<')
    .to(thread, { strokeDashoffset: 0, duration: 1 })
    .from('.tilak-icon', { scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, '-=0.3')
    .fromTo('.tilak-dot', { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' })
    .to('.tilak-dot', { boxShadow: '0 0 0 18px rgba(216,162,74,0)', duration: 0.6 }, '<')
    .from('.families-stage .scene-meta', { opacity: 0, y: 10, duration: 0.4 })
    .to({}, { duration: 0.4 });
  return tl;
}
