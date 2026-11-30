// Scene 02 — the card rises and its maroon-and-gold cover swings open like a book.
export default function init(section, { config, motifs, pinTimeline }) {
  const { couple, wedding } = config;
  const corners = ['tl', 'tr', 'bl', 'br'].map((c) => `<span class="corner-${c}">${motifs.corner()}</span>`).join('');
  section.innerHTML = `
    <div class="stage card-stage">
      <div class="card3d">
        <div class="card-inside">
          ${corners}
          <div class="lotus-top">${motifs.lotus()}</div>
          <p class="eyebrow">Together with their families</p>
          <h2 class="inside-names">
            <span class="script gold-text">${couple.groom}</span>
            <span class="weds">weds</span>
            <span class="script gold-text">${couple.bride}</span>
          </h2>
          <p class="inside-date">${wedding.dateText}</p>
          <p class="inside-venue">${wedding.city}</p>
        </div>
        <div class="card-cover">
          <div class="cover-front">
            ${corners}
            <div class="cover-kalash">${motifs.kalash()}</div>
            <p class="deva cover-deva gold-text">शुभ विवाह</p>
            <p class="script cover-script gold-text">Shubh Vivah</p>
            <div class="cover-feathers">${motifs.peacockFeather()}${motifs.peacockFeather()}</div>
          </div>
          <div class="cover-back"><div class="cover-pattern">${motifs.lotus()}${motifs.lotus()}${motifs.lotus()}</div></div>
        </div>
      </div>
    </div>`;

  // On phones the open book would be too wide, so the cover swings open and dissolves.
  const narrow = window.innerWidth < 760;
  const tl = pinTimeline(section, config.timings.cardOpen);
  tl.from('.card3d', { yPercent: 70, rotateX: 25, scale: 0.8, opacity: 0, duration: 1.2, ease: 'power2.out' })
    .to('.card-cover', { rotateY: -168, duration: 1.6, ease: 'power1.inOut' }, '+=0.15')
    .to('.card3d', { xPercent: narrow ? 0 : 50, duration: 1.6, ease: 'power1.inOut' }, '<')
    .to('.card-cover', { opacity: narrow ? 0 : 1, duration: 0.5 }, '-=0.5')
    .from('.card-inside > *:not([class^="corner"])', { opacity: 0, y: 16, stagger: 0.12, duration: 0.6 }, '-=0.9')
    .to({}, { duration: 0.5 });
  return tl;
}
