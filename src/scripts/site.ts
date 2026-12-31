/** Everything that moves on the page. Without it the page is complete and still. */
const root = document.documentElement;
const motion = root.classList.contains('motion');
const still = !motion;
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
const load = (v: HTMLVideoElement) => {
  v.src = `${v.dataset.base}${small ? 'small/' : ''}${v.dataset.film}.mp4`;
};
all<HTMLVideoElement>('video[data-film]').forEach((v) => {
  load(v);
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

// Glass. Each tile shows a blurred copy of the photo behind it, lined up once with the
// sharp one. Nothing is blurred while scrolling, which is what keeps phones smooth.
const ratio: Record<string, number> = { peak: 4 / 3, ridge: 1600 / 1326, snow: 1800 / 758 };
const desk = matchMedia('(min-width: 1000px)');
function align() {
  for (const stage of all<HTMLElement>('[data-stage]')) {
    const { offsetWidth: w, offsetHeight: h } = stage;
    const name = stage.dataset.stage!;
    const tall = name === 'peak' && !desk.matches;
    // On wide screens the opening's photo is raised, so the name sits below the face,
    // and runs 60px past its section, where it fades out.
    const up = name === 'peak' && !tall ? w * 0.055 : 0;
    // On a sideways tablet it stays small enough for the face to clear the tiles.
    const cap = name === 'peak' && w < 1280 ? w * 1.12 : Infinity;
    const width = tall ? w : Math.min(cap, Math.max(w, (h + (up ? up + 60 : 0)) * ratio[name]));
    const left = name === 'peak' ? Math.min(width - w, 80) : (width - w) / 2;
    stage.style.setProperty('--sw', `${width}px`);
    stage.style.setProperty('--ox', `${left}px`);
    stage.style.setProperty('--oy', `${up}px`);
    for (const tile of stage.querySelectorAll<HTMLElement>('.glass')) {
      let x = 0;
      let y = 0;
      for (let e: HTMLElement | null = tile; e && e !== stage; e = e.offsetParent as HTMLElement | null) {
        x += e.offsetLeft;
        y += e.offsetTop;
      }
      tile.style.setProperty('--x', `${x + left}px`);
      tile.style.setProperty('--y', `${y + up}px`);
    }
  }
}

// Switches in the opening: one button shows one panel. In a segmented control a thumb
// slides to the choice, its leading edge first, so it stretches like a drop.
const settle: (() => void)[] = [];
for (const box of all<HTMLElement>('[data-switch], [data-player]')) {
  const group = box.querySelector<HTMLElement>('[role=group]')!;
  const buttons = [...group.querySelectorAll('button')];
  const panels = [...box.querySelectorAll<HTMLElement>('.panel')];
  const video = box.querySelector('video');
  let at = buttons.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
  let thumb: HTMLElement | undefined;
  if (group.classList.contains('seg')) {
    thumb = document.createElement('i');
    thumb.className = 'thumb';
    group.prepend(thumb);
    group.classList.add('live');
  }
  const move = () => {
    if (!thumb) return;
    thumb.style.left = `${buttons[at].offsetLeft}px`;
    thumb.style.right = `${group.clientWidth - buttons[at].offsetLeft - buttons[at].offsetWidth}px`;
  };
  settle.push(move);
  buttons.forEach((b, i) =>
    b.addEventListener('click', () => {
      if (i === at) return;
      if (thumb) thumb.dataset.to = i > at ? 'right' : 'left';
      at = i;
      buttons.forEach((o, k) => o.setAttribute('aria-pressed', String(k === i)));
      panels.forEach((p, k) => {
        p.hidden = k !== i;
        p.classList.toggle('fresh', k === i);
      });
      move();
      if (group.scrollWidth > group.clientWidth) group.scrollTo({ left: b.offsetLeft - (group.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
      if (video) {
        const device = video.closest<HTMLElement>('.device')!;
        device.dataset.label = panels[i].querySelector('h2')!.textContent!;
        video.dataset.film = b.dataset.film;
        video.poster = `${video.dataset.base}${b.dataset.film}.jpg`;
        load(video);
        if (!('held' in video.dataset)) video.play().catch(() => {});
        label(video);
      }
    }),
  );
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
  align();
  settle.forEach((f) => f());
  place();
  update();
}).observe(document.body);
document.fonts.ready.then(() => {
  align();
  settle.forEach((f) => f());
  place();
});

// A soft light follows the pointer across the glass.
if (matchMedia('(hover: hover)').matches) {
  all('.glass').forEach((g) => g.insertAdjacentHTML('afterbegin', '<span class="shine" aria-hidden="true"></span>'));
  addEventListener(
    'pointermove',
    (e) => {
      const tile = (e.target as Element).closest?.<HTMLElement>('.glass');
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
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = next === 'light' ? '#dce7f5' : '#0c1a34';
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
