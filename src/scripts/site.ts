/** Everything that moves on the page. Without it the page is complete and still. */
const root = document.documentElement;
const motion = root.classList.contains('motion');
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const all = <T extends Element>(q: string) => [...document.querySelectorAll<T>(q)];

// Sections and tiles arrive once, when they first come into view.
const seen = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      seen.unobserve(e.target);
    }
  },
  { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
);
all('[data-reveal]').forEach((el) => seen.observe(el));

// Phone screens play only while they are on screen. A tap pauses or plays one.
const small = matchMedia('(pointer: coarse)').matches;
const label = (v: HTMLVideoElement) => {
  const b = v.closest<HTMLElement>('.device')!;
  b.toggleAttribute('data-paused', v.paused && 'held' in v.dataset);
  b.setAttribute('aria-label', `${v.paused ? 'Play' : 'Pause'} the ${b.dataset.label} animation`);
};
const films = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting && !('held' in v.dataset)) v.play().catch(() => {});
      else v.pause();
    }
  },
  { threshold: 0.3 },
);
all<HTMLVideoElement>('video[data-film]').forEach((v) => {
  v.src = `${v.dataset.base}${small ? 'small/' : ''}${v.dataset.film}.mp4`;
  if (!motion) v.dataset.held = '';
  v.addEventListener('play', () => label(v));
  v.addEventListener('pause', () => label(v));
  label(v);
  films.observe(v);
  v.closest('.device')!.addEventListener('click', () => {
    if (v.paused) {
      delete v.dataset.held;
      v.play().catch(() => {});
    } else {
      v.dataset.held = '';
      v.pause();
    }
  });
});

// The dock shows which part of the page is on screen.
const links = all<HTMLAnchorElement>('.dock .links a');
const targets = links.map((a) => document.querySelector<HTMLElement>(a.hash)!);
const pill = document.querySelector<HTMLElement>('.dock .pill')!;
let current = -2;
function mark() {
  let k = -1;
  targets.forEach((t, i) => {
    if (t.getBoundingClientRect().top <= innerHeight * 0.5) k = i;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = links.length - 1;
  if (k === current) return;
  current = k;
  links.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  place();
}
function place() {
  const a = links[current];
  pill.style.opacity = a ? '1' : '0';
  if (!a) return;
  pill.style.translate = `${a.offsetLeft}px 0`;
  pill.style.width = `${a.offsetWidth}px`;
}

// The statement lights up word by word as it is read.
const words = all<HTMLElement>('.about .word');
const statement = document.querySelector<HTMLElement>('.about p')!;
let lit = 0;
function light() {
  const r = statement.getBoundingClientRect();
  const n = Math.round(clamp((innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3), 0, 1) * words.length);
  for (let i = Math.min(n, lit); i < Math.max(n, lit); i++) words[i].classList.toggle('lit', i < n);
  lit = n;
}

// Work cards pile up while they fit on the screen.
const cases = all<HTMLElement>('.case');
const pile = document.querySelector<HTMLElement>('.cases')!;
function fit() {
  const top = parseFloat(getComputedStyle(pile).getPropertyValue('--top')) || 0;
  const room = innerHeight - top - 14 * cases.length - 16;
  pile.classList.toggle('stack', motion && cases.every((c) => c.offsetHeight <= room));
}

let queued = false;
const update = () => {
  queued = false;
  mark();
  if (motion) light();
};
addEventListener(
  'scroll',
  () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  },
  { passive: true },
);
new ResizeObserver(() => {
  fit();
  place();
  update();
}).observe(document.body);
document.fonts.ready.then(place);

// A soft light follows the pointer across the tiles.
if (matchMedia('(hover: hover)').matches) {
  addEventListener(
    'pointermove',
    (e) => {
      const tile = (e.target as Element).closest?.<HTMLElement>('.tile');
      if (!tile) return;
      const r = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
      tile.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}

// Light and dark.
const toggle = document.querySelector<HTMLButtonElement>('.dock .theme')!;
const describe = () => toggle.setAttribute('aria-label', `Switch to the ${root.dataset.theme === 'light' ? 'dark' : 'light'} theme`);
describe();
toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const apply = () => {
    root.dataset.theme = next;
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = next === 'light' ? '#f1f1ee' : '#0b0b0c';
    describe();
  };
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Private windows may refuse storage. The choice then lasts for this visit.
  }
  if (motion && 'startViewTransition' in document) document.startViewTransition(apply);
  else apply();
});
