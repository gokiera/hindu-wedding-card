import { prepDraw, findEvent, $, $$ } from '../utils.js';

// Scene 06 — Mehendi: a henna mandala draws itself stroke by stroke as you scroll.
// Make it draw slower/faster with config.timings.mehendi.
export default function init(section, { config, events, motifs, pinTimeline }) {
  const ev = findEvent(events, 'mehendi');
  section.innerHTML = `
    <div class="stage mehendi-stage">
      <div class="mehendi-art">${motifs.mehendiMandala()}</div>
      <div class="mehendi-paisley left">${motifs.paisley()}</div>
      <div class="mehendi-paisley right">${motifs.paisley()}</div>
      <div class="mehendi-text">
        <h2 class="scene-title"><span class="eyebrow">Ceremony</span><span class="script big">Mehendi</span></h2>
        <p class="scene-line">Every swirl a blessing, every dot a dream.</p>
        ${ev.date ? `<p class="scene-meta">${ev.date} · ${ev.time}<br>${ev.venue}</p><p class="scene-dress">Dress code: ${ev.dressCode}</p>` : ''}
      </div>
    </div>`;

  const art = $('.mehendi-art', section);
  const paths = prepDraw(art);
  const side = prepDraw($('.mehendi-paisley.left', section)).concat(prepDraw($('.mehendi-paisley.right', section)));
  const dots = $$('.dot', art);

  const tl = pinTimeline(section, config.timings.mehendi);
  tl.from('.mehendi-text', { opacity: 0, y: 30, duration: 0.5 })
    .to(paths, { strokeDashoffset: 0, duration: 0.5, stagger: { each: 3 / paths.length } }, 0.2)
    .from(dots, { scale: 0, transformOrigin: 'center', duration: 0.2, stagger: { each: 1 / dots.length } }, '-=1.2')
    .to(side, { strokeDashoffset: 0, duration: 1.2, stagger: 0.2 }, 0.6)
    .to(art, { rotate: 25, duration: tl.duration() || 4 }, 0)
    .to({}, { duration: 0.4 });
  return tl;
}
