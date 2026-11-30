// ─────────────────────────────────────────────────────────────
//  Edit the wedding details here. Everything on the card reads
//  from this file (and content/events.js for the functions).
// ─────────────────────────────────────────────────────────────
export const config = {
  couple: {
    groom: '[Groom Name]',
    bride: '[Bride Name]',
    hashtag: '#[GroomAndBride]',
  },

  families: {
    groom: {
      label: "Groom's family",
      parents: 'Mr. & Mrs. [Groom Father] [Surname]',
      grandparents: 'Late Shri [Grandfather] & Smt. [Grandmother]',
      city: '[Groom City]',
    },
    bride: {
      label: "Bride's family",
      parents: 'Mr. & Mrs. [Bride Father] [Surname]',
      grandparents: 'Shri [Grandfather] & Smt. [Grandmother]',
      city: '[Bride City]',
    },
  },

  wedding: {
    dateISO: '2027-02-14T19:30:00+05:30', // used for the countdown
    dateText: 'Sunday, 14 February 2027',
    muhurat: 'Shubh Muhurat: 7:30 PM onwards',
    city: '[City]',
    venue: '[Venue Name], [Area], [City]',
    mapUrl: 'https://maps.google.com/?q=[Venue+Name]',
  },

  invitation: {
    blessing: '॥ श्री गणेशाय नमः ॥',
    blessingLatin: 'Shree Ganeshaya Namah',
    shloka: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    message:
      'With the blessings of Lord Ganesha and our elders, we joyfully invite you and your family to grace the auspicious wedding of our children and shower them with your love and blessings.',
  },

  rsvp: {
    contactName: '[Contact Name]',
    phone: '+91 00000 00000',          // shown as text and used for tel:
    whatsapp: '910000000000',          // digits only, used for wa.me link
    message: 'Namaste! We will be delighted to attend the wedding of [Groom Name] & [Bride Name].',
    deadline: 'Kindly respond by 31 January 2027',
    thanks: 'Your presence is the greatest gift. Dhanyavaad!',
  },

  music: {
    file: 'shubh-vivah.wav', // any file in assets/audio/ — swap for a licensed shehnai MP3 if you like
    volume: 0.55,
    fadeInMs: 2500,
  },

  // ── Animation timings (scroll distance per scene, as % of screen height) ──
  timings: {
    smoothScroll: 1.25,        // Lenis duration — higher = silkier, slower
    opening: 120,
    envelope: 160,
    cardOpen: 160,
    invitation: 180,
    typeSpeed: 1,              // 1 = normal, 2 = types twice as fast
    families: 140,
    haldi: 140,
    mehendi: 220,              // longer = henna draws slower
    sangeet: 150,
    baraat: 200,
    mandap: 260,
    vidaai: 160,
    reception: 140,
  },
};
