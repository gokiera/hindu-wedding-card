// Scene registry — order here is the order on the page.
import opening from './00-opening.js';
import envelope from './01-envelope.js';
import cardOpen from './02-card-open.js';
import invitation from './03-invitation-message.js';
import families from './04-families.js';
import haldi from './05-haldi.js';
import mehendi from './06-mehendi.js';
import sangeet from './07-sangeet.js';
import baraat from './08-baraat.js';
import mandap from './09-mandap-saat-phere.js';
import vidaai from './10-vidaai.js';
import reception from './11-reception.js';
import timeline from './12-events-timeline.js';
import rsvp from './13-rsvp-footer.js';

export const scenes = [
  { id: 'scene-00-opening', init: opening },
  { id: 'scene-01-envelope', init: envelope },
  { id: 'scene-02-card-open', init: cardOpen },
  { id: 'scene-03-invitation-message', init: invitation },
  { id: 'scene-04-families', init: families },
  { id: 'scene-05-haldi', init: haldi },
  { id: 'scene-06-mehendi', init: mehendi },
  { id: 'scene-07-sangeet', init: sangeet },
  { id: 'scene-08-baraat', init: baraat },
  { id: 'scene-09-mandap-saat-phere', init: mandap },
  { id: 'scene-10-vidaai', init: vidaai },
  { id: 'scene-11-reception', init: reception },
  { id: 'scene-12-events-timeline', init: timeline },
  { id: 'scene-13-rsvp-footer', init: rsvp },
];
