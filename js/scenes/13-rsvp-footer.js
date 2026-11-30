import { $, $$ } from '../utils.js';

const icsDate = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

// Scene 13 — RSVP buttons (WhatsApp, call, calendar, map) and a warm thank-you.
export default function init(section, { gsap, config, motifs, reduced, scrollTo }) {
  const { rsvp, couple, wedding } = config;
  const wa = `https://wa.me/${rsvp.whatsapp}?text=${encodeURIComponent(rsvp.message)}`;
  const start = icsDate(wedding.dateISO);
  const end = icsDate(new Date(new Date(wedding.dateISO).getTime() + 5 * 3600e3).toISOString());
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shubh Vivah//EN', 'BEGIN:VEVENT',
    `UID:${start}-shubh-vivah`, `DTSTAMP:${start}`, `DTSTART:${start}`, `DTEND:${end}`,
    `SUMMARY:Wedding of ${couple.groom} & ${couple.bride}`, `LOCATION:${wedding.venue}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;

  section.innerHTML = `
    <div class="rsvp-wrap">
      <div class="rsvp-card">
        <div class="rsvp-diyas">${motifs.diya()}${motifs.om()}${motifs.diya()}</div>
        <p class="eyebrow">RSVP</p>
        <h2>We await your blessings</h2>
        <p class="rsvp-deadline">${rsvp.deadline}</p>
        <div class="rsvp-actions">
          <a class="btn primary" href="${wa}" target="_blank" rel="noopener">Reply on WhatsApp</a>
          <a class="btn" href="tel:${rsvp.phone.replace(/\s/g, '')}">Call ${rsvp.contactName}</a>
          <a class="btn" href="${icsHref}" download="shubh-vivah.ics">Add to calendar</a>
          <a class="btn" href="${wedding.mapUrl}" target="_blank" rel="noopener">Open map</a>
        </div>
        <p class="rsvp-contact">${rsvp.contactName} · ${rsvp.phone}</p>
      </div>
      <footer class="site-footer">
        ${motifs.toran(16, 'footer-toran')}
        <p class="thanks script gold-text">${rsvp.thanks}</p>
        <p class="footer-names">${couple.groom} &amp; ${couple.bride} · ${couple.hashtag}</p>
        <p class="footer-blessing deva">॥ शुभ विवाह ॥</p>
        <button class="to-top" type="button">↑ Back to the beginning</button>
      </footer>
    </div>`;

  $('.to-top', section).addEventListener('click', () => scrollTo(0));

  $$('.flame', section).forEach((f, i) =>
    gsap.to(f, { scaleY: 1.12, scaleX: 0.92, duration: 0.45, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.2 }));

  if (reduced) return null;
  gsap.from($('.rsvp-card', section).children, {
    y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: section, start: 'top 70%' },
  });
  gsap.from($('.site-footer', section).children, {
    y: 30, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: $('.site-footer', section), start: 'top 90%' },
  });
  return null;
}
