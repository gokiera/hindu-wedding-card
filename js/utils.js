// Small DOM helpers shared by scenes.
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Wrap every character in a span (keeps words together for wrapping). */
export function splitChars(el) {
  const words = el.textContent.split(/(\s+)/);
  el.textContent = '';
  const chars = [];
  for (const w of words) {
    if (/^\s+$/.test(w)) { el.append(' '); continue; }
    const word = document.createElement('span');
    word.className = 'word';
    for (const ch of [...w]) {
      const s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch;
      word.append(s);
      chars.push(s);
    }
    el.append(word);
  }
  return chars;
}

/** Prepare .draw paths for stroke animation; returns the elements. */
export function prepDraw(root) {
  const paths = $$('.draw', root);
  paths.forEach((p) => {
    const len = p.getTotalLength ? Math.ceil(p.getTotalLength()) + 2 : 1000;
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
  });
  return paths;
}

/** Find an event by name keyword for showing date/time in scenes. */
export const findEvent = (events, key) => events.find((e) => e.name.toLowerCase().includes(key)) || {};

export const rand = (a, b) => a + Math.random() * (b - a);
