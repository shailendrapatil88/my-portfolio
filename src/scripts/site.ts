/** Everything that moves on the page. Without it the page is complete and still. */
const root = document.documentElement;
const motion = root.classList.contains('motion');
const all = <T extends Element>(q: string) => [...document.querySelectorAll<T>(q)];

// Sections arrive once, when they first come into view.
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
      if (e.isIntersecting && !('held' in v.dataset)) {
        // A film is fetched the first time its phone is shown.
        if (!v.src) v.src = `${v.dataset.base}${small ? 'small/' : ''}${v.dataset.film}.mp4`;
        v.play().catch(() => {});
      } else v.pause();
    }
  },
  { threshold: 0.3 },
);
all<HTMLVideoElement>('video[data-film]').forEach((v) => {
  if (!motion) v.dataset.held = '';
  v.addEventListener('play', () => label(v));
  v.addEventListener('pause', () => label(v));
  label(v);
  films.observe(v);
  v.closest('.device')!.addEventListener('click', () => {
    if (v.paused) {
      delete v.dataset.held;
      if (!v.src) v.src = `${v.dataset.base}${small ? 'small/' : ''}${v.dataset.film}.mp4`;
      v.play().catch(() => {});
    } else {
      v.dataset.held = '';
      v.pause();
    }
  });
});

// Projects: one spine is open at a time.
const cases = all<HTMLElement>('.case');
const wide = matchMedia('(min-width: 1100px)');
function show(next: HTMLElement) {
  for (const c of cases) {
    const open = c === next;
    c.toggleAttribute('data-open', open);
    c.querySelector('.tab')!.setAttribute('aria-expanded', String(open));
    c.querySelector<HTMLElement>('.panel')!.inert = !open;
    c.classList.remove('fresh');
  }
  next.querySelectorAll<HTMLElement>('.text > *').forEach((el, k) => el.style.setProperty('--k', String(k)));
  void next.offsetWidth;
  next.classList.add('fresh');
}
cases.forEach((c) => {
  c.querySelector<HTMLElement>('.panel')!.inert = !c.hasAttribute('data-open');
  c.querySelector('.tab')!.addEventListener('click', () => {
    if (c.hasAttribute('data-open')) return;
    // On a phone the list above gets shorter, so the page follows the row that was tapped.
    const before = c.getBoundingClientRect().top;
    if (wide.matches) return show(c);
    // On a phone the open project above closes at once and the page holds the tapped row
    // where it was, so only the new one is seen opening.
    const open = cases.filter((o) => o.hasAttribute('data-open'));
    open.forEach((o) => o.classList.add('snap'));
    show(c);
    scrollBy({ top: c.getBoundingClientRect().top - before, behavior: 'instant' });
    requestAnimationFrame(() => open.forEach((o) => o.classList.remove('snap')));
  });
});

// Photos: a tap brings a print to the top of the pile.
let pile = 1;
all<HTMLElement>('.print').forEach((p) => p.addEventListener('click', () => (p.style.zIndex = String(++pile))));

// The bar shows which part of the page is on screen.
const links = all<HTMLAnchorElement>('.links a');
const targets = links.map((a) => document.querySelector<HTMLElement>(a.hash)!);
const pill = document.querySelector<HTMLElement>('.links .pill')!;
let current = -2;
function place() {
  const a = links[current];
  pill.style.opacity = a ? '1' : '0';
  if (!a) return;
  pill.style.translate = `${a.offsetLeft}px 0`;
  pill.style.width = `${a.offsetWidth}px`;
}
function mark() {
  let k = -1;
  targets.forEach((t, i) => {
    if (t.getBoundingClientRect().top <= innerHeight * 0.5) k = i;
  });
  if (innerHeight + scrollY >= root.scrollHeight - 4) k = links.length - 1;
  if (k === current) return;
  current = k;
  links.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  place();
}

// Career: the line fills as it is read, and the large year follows the job on screen.
const line = document.querySelector<HTMLElement>('.line')!;
const stops = all<HTMLElement>('.stop');
const year = document.querySelector<HTMLElement>('.year')!;
const where = document.querySelector<HTMLElement>('.place')!;
let now = -1;
function read() {
  const r = line.getBoundingClientRect();
  const eye = innerHeight * 0.5;
  line.style.setProperty('--read', String(Math.min(1, Math.max(0, (eye - r.top) / r.height))));
  let k = 0;
  stops.forEach((s, i) => {
    if (s.getBoundingClientRect().top <= eye) k = i;
  });
  if (k === now) return;
  const down = k > now;
  now = k;
  stops.forEach((s, i) => s.classList.toggle('now', i === k));
  where.textContent = stops[k].dataset.place!;
  const old = year.firstElementChild as HTMLElement;
  if (old.textContent === stops[k].dataset.year) return;
  const fresh = document.createElement('span');
  fresh.textContent = stops[k].dataset.year!;
  if (!motion) return old.replaceWith(fresh);
  // The years roll like a counter: later jobs push up, earlier ones push down.
  year.replaceChildren(...(down ? [old, fresh] : [fresh, old]));
  const to = down ? ['0', '-100%'] : ['-100%', '0'];
  const roll = { duration: 600, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' };
  old.animate({ translate: to.map((y) => `0 ${y}`) }, roll);
  fresh.animate({ translate: to.map((y) => `0 ${y}`) }, roll).finished.then(() => year.replaceChildren(fresh));
}

let queued = false;
function frame() {
  queued = false;
  mark();
  read();
}
addEventListener(
  'scroll',
  () => {
    if (!queued) queued = !!requestAnimationFrame(frame);
  },
  { passive: true },
);
addEventListener('resize', () => {
  frame();
  place();
});
frame();
document.fonts.ready.then(place);

// Touch feedback: light spreads from the fingertip and the control gives slightly, then springs back.
let release: (() => void) | undefined;
const press = (el: HTMLElement, x: number, y: number) => {
  const light = document.createElement('span');
  light.className = 'touch';
  light.setAttribute('aria-hidden', 'true');
  el.append(light);
  const r = light.getBoundingClientRect();
  light.style.setProperty('--tx', `${x - r.left}px`);
  light.style.setProperty('--ty', `${y - r.top}px`);
  light.style.setProperty('--td', `${Math.min(420, Math.max(120, Math.max(r.width, r.height) * 1.6))}px`);
  const began = performance.now();
  // Large things move less than small ones.
  const depth = String(1 - Math.min(0.06, 7 / Math.max(el.offsetWidth, el.offsetHeight)));
  const down = motion ? el.animate({ scale: ['1', depth] }, { duration: 160, easing: 'ease-out', fill: 'forwards' }) : null;
  return () => {
    // A quick tap still shows for long enough to be seen.
    setTimeout(
      () => {
        down?.cancel();
        if (motion) el.animate({ scale: [depth, '1.012', '1'] }, { duration: 420, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
        light.animate({ opacity: [1, 0] }, { duration: 320, easing: 'ease-out', fill: 'forwards' }).finished.then(() => light.remove());
      },
      Math.max(0, 170 - (performance.now() - began)),
    );
  };
};
addEventListener(
  'pointerdown',
  (e) => {
    const el = (e.target as Element).closest?.<HTMLElement>('a, button');
    if (!el || !e.isPrimary || e.button) return;
    release?.();
    const start = () => (release = press(el, e.clientX, e.clientY));
    // A finger that starts a scroll shouldn't light anything up, so touch waits a moment.
    const wait = e.pointerType === 'touch' ? setTimeout(start, 70) : (start(), 0);
    const off = new AbortController();
    const end = (up: Event) => {
      clearTimeout(wait);
      if (!release && up.type === 'pointerup') start();
      release?.();
      release = undefined;
      off.abort();
    };
    for (const type of ['pointerup', 'pointercancel']) addEventListener(type, end, { signal: off.signal });
  },
  { passive: true },
);
