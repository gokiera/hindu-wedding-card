import { $, $$ } from '../utils.js';

// Scene 12 — every function from content/events.js, in order, on a golden thread with a countdown.
export default function init(section, { gsap, ScrollTrigger, config, events, motifs, reduced }) {
  const cards = events.map((e, i) => {
    const icon = (motifs.iconFor[e.icon] || motifs.diya)('ev-icon');
    return `
      <li class="ev ${i % 2 ? 'right' : 'left'}">
        <span class="ev-node" aria-hidden="true"></span>
        <article class="ev-card">
          <div class="ev-icon-wrap">${icon}</div>
          <div>
            <h3>${e.name}</h3>
            <p class="ev-when"><strong>${e.date}</strong> · ${e.time}</p>
            <p class="ev-venue">📍 ${e.venue}</p>
            ${e.dressCode ? `<p class="ev-dress">Dress code: ${e.dressCode}</p>` : ''}
            ${e.note ? `<p class="ev-note">${e.note}</p>` : ''}
          </div>
        </article>
      </li>`;
  }).join('');

  section.innerHTML = `
    <div class="timeline-wrap">
      <header class="timeline-head">
        ${motifs.toran(14, 'timeline-toran')}
        <p class="eyebrow">Save the dates</p>
        <h2>Wedding Festivities</h2>
        <div class="countdown" aria-label="Countdown to the wedding">
          <div><b data-u="d">0</b><span>Days</span></div>
          <div><b data-u="h">0</b><span>Hours</span></div>
          <div><b data-u="m">0</b><span>Minutes</span></div>
          <div><b data-u="s">0</b><span>Seconds</span></div>
        </div>
      </header>
      <div class="timeline">
        <span class="spine" aria-hidden="true"><span class="spine-fill"></span></span>
        <ol class="ev-list">${cards}</ol>
      </div>
    </div>`;

  // countdown
  const target = new Date(config.wedding.dateISO).getTime();
  const units = Object.fromEntries($$('.countdown b', section).map((b) => [b.dataset.u, b]));
  const tick = () => {
    let d = Math.max(0, target - Date.now()) / 1000;
    const vals = { d: Math.floor(d / 86400), h: Math.floor((d % 86400) / 3600), m: Math.floor((d % 3600) / 60), s: Math.floor(d % 60) };
    for (const k in vals) units[k].textContent = String(vals[k]).padStart(2, '0');
  };
  tick();
  setInterval(tick, 1000);

  if (reduced) return null;

  gsap.fromTo($('.spine-fill', section), { scaleY: 0 }, {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: $('.timeline', section), start: 'top 70%', end: 'bottom 70%', scrub: 0.6 },
  });
  gsap.from($('.timeline-head', section).children, {
    y: 40, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: section, start: 'top 75%' },
  });
  $$('.ev', section).forEach((li) => {
    const fromX = li.classList.contains('left') ? -60 : 60;
    gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 82%', toggleActions: 'play none none reverse' } })
      .from($('.ev-card', li), { x: fromX, y: 30, opacity: 0, duration: 0.9, ease: 'power3.out' })
      .from($('.ev-node', li), { scale: 0, duration: 0.5, ease: 'back.out(3)' }, 0.2)
      .from($('.ev-icon-wrap', li), { rotate: -30, scale: 0.6, opacity: 0, duration: 0.7, ease: 'back.out(2)' }, 0.25);
  });
  return null;
}
