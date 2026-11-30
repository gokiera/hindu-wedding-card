import gsap from 'gsap';

// Background music: browsers only allow sound after a tap/click/key, so we start
// on the first interaction (or the "Open invitation" button) and fade in gently.
export function setupMusic({ file = 'shubh-vivah.wav', volume = 0.55, fadeInMs = 2500 }) {
  const src = new URL(`../assets/audio/${file}`, import.meta.url).href;
  const audio = document.getElementById('bg-music');
  const btn = document.querySelector('.music-toggle');
  audio.src = src;
  audio.volume = 0;
  let wanted = true; // user hasn't muted

  const render = () => {
    const on = !audio.paused;
    btn.classList.toggle('is-playing', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  };

  const play = () => {
    if (!audio.paused) return Promise.resolve();
    return audio.play().then(() => {
      gsap.to(audio, { volume, duration: fadeInMs / 1000, ease: 'sine.out' });
      render();
    }).catch(() => {});
  };
  const pause = () => {
    gsap.to(audio, { volume: 0, duration: 0.6, onComplete: () => { audio.pause(); render(); } });
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    wanted = audio.paused;
    wanted ? play() : pause();
  });

  const firstGesture = () => {
    if (wanted) play();
    ['pointerdown', 'keydown', 'touchstart'].forEach((t) => window.removeEventListener(t, firstGesture));
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((t) => window.addEventListener(t, firstGesture, { passive: true }));

  // pause when the tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !audio.paused) audio.pause();
    else if (!document.hidden && wanted && audio.currentTime > 0) play();
    render();
  });

  audio.addEventListener('play', render);
  audio.addEventListener('pause', render);
  return { play, pause, audio };
}
