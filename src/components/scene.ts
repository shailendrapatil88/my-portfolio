import {
  AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, Line,
  LineBasicMaterial, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, Scene, Shape, ShapeGeometry,
  SRGBColorSpace, TextureLoader, VideoTexture, WebGLRenderer, type Texture,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const W = 3;
const H = 6.5;
const DEPTH = 0.26;
const ACCENT = '#7fb0ff';

function rounded(w: number, h: number, r: number) {
  const s = new Shape();
  const x = w / 2;
  const y = h / 2;
  s.moveTo(-x + r, -y).lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r).lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r).lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}

/** A flat rounded panel whose texture covers it edge to edge. */
function panel(w: number, h: number, r: number) {
  const g = new ShapeGeometry(rounded(w, h, r), 16);
  const p = g.attributes.position;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    uv[i * 2] = p.getX(i) / w + 0.5;
    uv[i * 2 + 1] = p.getY(i) / h + 0.5;
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  return g;
}

function slab(w: number, h: number, r: number, depth: number, bevel: number) {
  const g = new ExtrudeGeometry(rounded(w - bevel * 2, h - bevel * 2, r), {
    depth: depth - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 20,
  });
  g.translate(0, 0, -depth / 2 + bevel);
  return g;
}

type Film = { video: HTMLVideoElement; texture: Texture; poster: Texture };

export class Films {
  private all = new Map<string, Film>();
  private wanted = new Set<string>();
  paused = false;
  constructor(private base: string) {}
  /** The film's picture: its poster until the video has loaded. */
  get(name: string) {
    let f = this.all.get(name);
    if (!f) {
      const video = document.createElement('video');
      Object.assign(video, { src: `${this.base}${name}.mp4`, muted: true, loop: true, playsInline: true, preload: 'auto', crossOrigin: 'anonymous' });
      const texture = new VideoTexture(video);
      texture.colorSpace = SRGBColorSpace;
      const poster = new TextureLoader().load(`${this.base}${name}.jpg`);
      poster.colorSpace = SRGBColorSpace;
      f = { video, texture, poster };
      this.all.set(name, f);
    }
    return f.video.readyState >= 2 ? f.texture : f.poster;
  }
  /** Only films that can be seen keep playing. */
  play(names: string[]) {
    this.wanted = new Set(names);
    this.sync();
  }
  sync() {
    for (const [name, { video }] of this.all) {
      if (this.wanted.has(name) && !this.paused && !document.hidden) video.play().catch(() => {});
      else video.pause();
    }
  }
}

/** Line drawings on the plates inside the phone. */
function drawing(kind: 'state' | 'architecture' | 'data' | 'native') {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 832;
  const g = c.getContext('2d')!;
  g.fillStyle = '#000';
  g.fillRect(0, 0, 384, 832);
  g.strokeStyle = g.fillStyle = '#fff';
  g.lineWidth = 5;
  g.lineCap = g.lineJoin = 'round';
  const box = (x: number, y: number, w: number, h: number, r = 18) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke(); };
  if (kind === 'state') {
    for (let k = 0; k < 5; k++) {
      g.beginPath();
      for (let y = 60; y <= 772; y += 8) g.lineTo(192 + Math.sin(y / 113 + k * 0.55) * (40 + k * 24), y);
      g.globalAlpha = 1 - k * 0.15;
      g.stroke();
    }
    g.globalAlpha = 1;
    for (const y of [180, 416, 652]) { g.beginPath(); g.arc(192 + Math.sin(y / 113) * 40, y, 15, 0, 7); g.fill(); }
  }
  if (kind === 'architecture') {
    [0, 1, 2, 3].forEach((k) => box(46 + k * 38, 80 + k * 84, 292 - k * 76, 672 - k * 168, 34 - k * 4));
    g.beginPath(); g.arc(192, 416, 14, 0, 7); g.fill();
  }
  if (kind === 'data') {
    for (let r = 0; r < 9; r++) {
      box(52, 70 + r * 78, 280, 58, 14);
      g.beginPath(); g.moveTo(80, 99 + r * 78); g.lineTo(130 + ((r * 53) % 90), 99 + r * 78); g.moveTo(262, 99 + r * 78); g.lineTo(304, 99 + r * 78); g.stroke();
    }
  }
  if (kind === 'native') {
    box(122, 330, 140, 172, 20);
    box(156, 372, 72, 88, 10);
    for (let k = 0; k < 5; k++) {
      const x = 138 + k * 27;
      const far = 60 + k * 66;
      g.beginPath();
      g.moveTo(x, 330); g.lineTo(x, 250 - Math.abs(k - 2) * 40); g.lineTo(far, 210 - Math.abs(k - 2) * 40); g.lineTo(far, 80);
      g.moveTo(x, 502); g.lineTo(x, 582 + Math.abs(k - 2) * 40); g.lineTo(far, 622 + Math.abs(k - 2) * 40); g.lineTo(far, 752);
      g.stroke();
    }
  }
  const t = new CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}

export class Phone extends Group {
  private screenMaterial = new MeshBasicMaterial({ toneMapped: false });
  private front = new Group();
  private back = new Group();
  private plates: { group: Group; ink: MeshStandardMaterial; edge: LineBasicMaterial; glow: number }[] = [];
  film = '';

  constructor(private films: Films, withInside: boolean) {
    super();
    const metal = new MeshStandardMaterial({ color: '#8b95a8', metalness: 1, roughness: 0.28 });
    const rear = new MeshStandardMaterial({ color: '#2a3342', metalness: 0.55, roughness: 0.38 });
    const black = new MeshStandardMaterial({ color: '#05070b', metalness: 0.4, roughness: 0.15 });

    this.back.add(new Mesh(slab(W, H, 0.42, DEPTH, 0.05), metal));
    const cover = new Mesh(panel(W - 0.1, H - 0.1, 0.4), rear);
    cover.rotation.y = Math.PI;
    cover.position.z = -DEPTH / 2 - 0.002;
    this.back.add(cover);
    const island = new Mesh(slab(1.25, 1.35, 0.32, 0.1, 0.03), rear);
    island.position.set(0.68, H / 2 - 0.95, -DEPTH / 2 - 0.04);
    this.back.add(island);
    for (const [x, y] of [[0.96, 0.3], [0.96, -0.3], [0.42, 0]]) {
      const ring = new Mesh(new CylinderGeometry(0.25, 0.25, 0.09, 40), metal);
      const lens = new Mesh(new CylinderGeometry(0.19, 0.19, 0.1, 40), black);
      for (const m of [ring, lens]) {
        m.rotation.x = Math.PI / 2;
        m.position.set(x, H / 2 - 0.95 + y, -DEPTH / 2 - 0.12);
        this.back.add(m);
      }
    }
    for (const [y, h] of [[1.2, 0.75], [0.1, 0.42]]) {
      const b = new Mesh(new BoxGeometry(0.05, h, 0.1), metal);
      b.position.set(W / 2 + 0.015, y, 0);
      this.back.add(b);
    }

    const bezel = new Mesh(slab(W - 0.06, H - 0.06, 0.4, 0.05, 0.015), black);
    const screen = new Mesh(panel(W - 0.2, H - 0.2, 0.33), this.screenMaterial);
    screen.position.z = 0.027;
    const camera = new Mesh(new CylinderGeometry(0.065, 0.065, 0.01, 24), black);
    camera.rotation.x = Math.PI / 2;
    camera.position.set(0, H / 2 - 0.26, 0.03);
    const glass = new Mesh(panel(W - 0.08, H - 0.08, 0.39), new MeshStandardMaterial({ color: '#ffffff', metalness: 1, roughness: 0.06, transparent: true, opacity: 0.07, depthWrite: false }));
    glass.position.z = 0.034;
    this.front.add(bezel, screen, camera, glass);

    if (withInside) {
      for (const kind of ['state', 'architecture', 'data', 'native'] as const) {
        const group = new Group();
        const map = drawing(kind);
        const ink = new MeshStandardMaterial({ color: '#1d2738', metalness: 0.5, roughness: 0.4, emissive: ACCENT, emissiveMap: map, emissiveIntensity: 0.4, transparent: true, opacity: 0.94 });
        const edge = new LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.4 });
        const outline = new Line(new BufferGeometry().setFromPoints([...rounded(W - 0.1, H - 0.1, 0.4).getPoints(12), rounded(W - 0.1, H - 0.1, 0.4).getPoints(1)[0]]), edge);
        outline.position.z = 0.005;
        group.add(new Mesh(panel(W - 0.1, H - 0.1, 0.4), ink), outline);
        this.plates.push({ group, ink, edge, glow: 0 });
        this.add(group);
      }
    }
    this.add(this.back, this.front);
    this.open(0, -1, 1);
  }

  show(film: string) {
    this.film = film;
    const map = this.films.get(film);
    if (map === this.screenMaterial.map) return;
    this.screenMaterial.map = map;
    this.screenMaterial.needsUpdate = true;
  }

  /** Pull the phone apart. `active` is the layer to light up, counted from the screen back. */
  open(amount: number, active: number, ease: number) {
    const gap = amount * 1.45;
    const slide = (i: number, g: Group) => (g.position.x = MathUtils.lerp(g.position.x, amount > 0.6 && active === i ? 0.7 : 0, ease));
    this.front.position.z = DEPTH / 2 + 0.004 + gap * 2;
    slide(0, this.front);
    this.plates.forEach((p, i) => {
      p.group.visible = amount > 0.004;
      p.group.position.z = gap * (1 - i);
      slide(i + 1, p.group);
      p.glow = MathUtils.lerp(p.glow, active === i + 1 ? 1 : 0, ease);
      p.ink.emissiveIntensity = 0.32 + p.glow * 1.1;
      p.edge.opacity = 0.3 + p.glow * 0.7;
    });
    this.back.position.z = -gap * 2.35;
  }
}

/** Thin lines drifting behind the phone, like live market data. */
class Streams extends Group {
  private rows: { line: Line; k: number }[] = [];
  readonly material = new LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.3 });
  constructor() {
    super();
    for (let k = 0; k < 26; k++) {
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(121 * 3), 3));
      const line = new Line(g, this.material);
      line.frustumCulled = false;
      this.rows.push({ line, k });
      this.add(line);
    }
    this.position.z = -7;
  }
  update(t: number, width: number) {
    for (const { line, k } of this.rows) {
      const p = line.geometry.attributes.position as BufferAttribute;
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const pinch = 0.25 + Math.abs(u - 0.62) * 1.9;
        const y = (k - 12.5) * 0.3 * pinch + Math.sin(u * 6 + t * 0.35 + k * 0.16) * 0.8 + Math.sin(u * 13 - t * 0.5 + k * 0.3) * 0.22;
        p.setXYZ(i, (u - 0.5) * width * 1.6, y, Math.sin(u * 4 + k * 0.2) * 1.4);
      }
      p.needsUpdate = true;
    }
  }
}

export class Stage {
  renderer: WebGLRenderer;
  scene = new Scene();
  camera = new PerspectiveCamera(28, 1, 1, 60);
  streams = new Streams();
  /** Size of the visible area at the phone's distance. */
  height = 10;
  width = 10;
  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    this.camera.position.z = this.height / 2 / Math.tan(MathUtils.degToRad(14));
    const room = new PMREMGenerator(this.renderer);
    this.scene.environment = room.fromScene(new RoomEnvironment(), 0.03).texture;
    this.scene.environmentIntensity = 0.7;
    const key = new DirectionalLight('#dce8ff', 2.4);
    key.position.set(5, 7, 9);
    const rim = new DirectionalLight(ACCENT, 3);
    rim.position.set(-8, 2, -5);
    this.scene.add(new AmbientLight('#8fa5c9', 0.5), key, rim, this.streams);
  }
  resize(w: number, h: number) {
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.width = this.height * this.camera.aspect;
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
}
