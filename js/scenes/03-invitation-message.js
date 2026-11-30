import { $, splitChars } from '../utils.js';

// Scene 03 — the invitation types itself out as you scroll, framed by kalash & diyas.
export default function init(section, { config, motifs, pinTimeline }) {
  const { invitation, couple, wedding } = config;
  section.innerHTML = `
    <div class="stage invite-stage">
      <div class="invite-card">
        <div class="invite-om">${motifs.om()}</div>
        <p class="eyebrow">Sadar Amantran · सादर आमंत्रण</p>
        <p class="invite-message"></p>
        <p class="invite-couple"><span class="script gold-text">${couple.groom}</span> <span class="amp">&amp;</span> <span class="script gold-text">${couple.bride}</span></p>
        <p class="invite-when">${wedding.dateText} · ${wedding.muhurat}</p>
        <p class="invite-where">${wedding.venue}</p>
      </div>
      <div class="side-kalash left">${motifs.kalash()}${motifs.diya()}</div>
      <div class="side-kalash right">${motifs.kalash()}${motifs.diya()}</div>
    </div>`;

  const msg = $('.invite-message', section);
  msg.textContent = invitation.message;
  const chars = splitChars(msg);
  const speed = config.timings.typeSpeed || 1;

  const tl = pinTimeline(section, config.timings.invitation);
  tl.from('.invite-card', { y: 80, opacity: 0, scale: 0.95, duration: 0.8 })
    .from('.side-kalash.left', { xPercent: -120, opacity: 0, duration: 0.8 }, '<')
    .from('.side-kalash.right', { xPercent: 120, opacity: 0, duration: 0.8 }, '<')
    .from('.invite-om', { scale: 0, rotate: -90, duration: 0.6, ease: 'back.out(2)' }, '-=0.3')
    .from(chars, { opacity: 0, y: 6, duration: 0.05, stagger: { each: 0.018 / speed } })
    .from('.invite-couple, .invite-when, .invite-where', { opacity: 0, y: 14, stagger: 0.2, duration: 0.5 })
    .to({}, { duration: 0.4 });
  return tl;
}
