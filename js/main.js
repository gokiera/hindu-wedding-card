import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { config } from '../content/config.js';
import { events } from '../content/events.js';
import * as motifs from './motifs.js';
import { setupMusic } from './music.js';
import { scenes } from './scenes/index.js';

gsap.registerPlugin(ScrollTrigger);
// An invitation should always open at the Ganesha blessing, not mid-story.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.toggle('reduced', reduced);

// Smooth scroll, driven by GSAP's ticker so ScrollTrigger and Lenis stay in sync.
const lenis = reduced ? null : new Lenis({ duration: config.timings.smoothScroll, smoothWheel: true, touchMultiplier: 1.4 });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

const music = setupMusic(config.music);

// Pinned, scroll-scrubbed timeline for a scene (or a plain paused one when motion is reduced).
function pinTimeline(section, lengthPct) {
  if (reduced) return gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  return gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section, start: 'top top', end: () => `+=${(window.innerHeight * lengthPct) / 100}`,
      pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
    },
  });
}
// Scroll to a pixel value, or into a scene (`into` = 0..1 of the way through its pinned animation).
const scrollTo = (target, into = 0) => {
  if (typeof target !== 'number') {
    const el = document.querySelector(target);
    if (!el) return;
    const box = el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el;
    target = box.getBoundingClientRect().top + window.scrollY + Math.max(0, box.offsetHeight - window.innerHeight) * into;
  }
  if (lenis) return lenis.scrollTo(target, { duration: 2.4 });
  window.scrollTo(0, target);
};

const ctx = { gsap, ScrollTrigger, config, events, motifs, reduced, pinTimeline, music, scrollTo };
for (const { id, init } of scenes) {
  const section = document.getElementById(id);
  const tl = init(section, ctx);
  if (reduced && tl) tl.progress(1); // show final state, no animation
}

// Gold progress bar
gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

// Refresh once fonts and images are ready so pin positions are exact.
window.addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
