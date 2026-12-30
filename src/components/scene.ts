import {
  AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, Line,
  LineBasicMaterial, LineSegments, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, Scene, Shape, ShapeGeometry,
  LinearFilter, ShaderMaterial, SRGBColorSpace, Texture, TextureLoader, WebGLRenderer,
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

type Film = { video: HTMLVideoElement; texture: Texture; poster: Texture; shown: number };

export class Films {
  private all = new Map<string, Film>();
  private wanted = new Set<string>();
  paused = false;
  constructor(private base: string, private light: boolean) {}
  /** The film's picture: its poster until the video has loaded. */
  get(name: string) {
    let f = this.all.get(name);
    if (!f) {
      const video = document.createElement('video');
      Object.assign(video, { src: `${this.base}${this.light ? 'small/' : ''}${name}.mp4`, muted: true, loop: true, playsInline: true, preload: 'none', crossOrigin: 'anonymous' });
      // three.js reads the size of the texture from these, and they start at 0.
      video.addEventListener('loadedmetadata', () => Object.assign(video, { width: video.videoWidth, height: video.videoHeight }));
      const texture = new Texture(video as unknown as HTMLImageElement);
      texture.colorSpace = SRGBColorSpace;
      texture.minFilter = LinearFilter;
      texture.generateMipmaps = false;
      const poster = new TextureLoader().load(`${this.base}${name}.jpg`);
      poster.colorSpace = SRGBColorSpace;
      f = { video, texture, poster, shown: -1 };
      this.all.set(name, f);
    }
    return f.shown >= 0 ? f.texture : f.poster;
  }
  /** Copy the current video frames to the GPU. This is the costly step, so the caller decides when. */
  refresh() {
    for (const name of this.wanted) {
      const f = this.all.get(name);
      if (!f || f.video.readyState < 2 || !f.video.width || f.video.currentTime === f.shown) continue;
      f.shown = f.video.currentTime;
      f.texture.needsUpdate = true;
    }
  }
  /** Load posters ahead of time, one by one, so no chapter change has to wait for one. */
  async warm(names: string[], renderer: WebGLRenderer) {
    for (const name of names) {
      this.get(name);
      const { poster } = this.all.get(name)!;
      await new Promise((r) => setTimeout(r, 250));
      const image = poster.image as HTMLImageElement | undefined;
      if (image) await image.decode().catch(() => {});
      if (poster.image) renderer.initTexture(poster);
    }
  }
  /** Only films that can be seen keep playing. */
  play(names: string[]) {
    if (names.length === this.wanted.size && names.every((n) => this.wanted.has(n))) return;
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

/** The drawing in its final colours, for a material that ignores light. */
function tinted(map: CanvasTexture) {
  const c = map.image as HTMLCanvasElement;
  const g = c.getContext('2d')!;
  g.globalCompositeOperation = 'multiply';
  g.fillStyle = ACCENT;
  g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'lighten';
  g.fillStyle = '#35435a';
  g.fillRect(0, 0, c.width, c.height);
  map.colorSpace = SRGBColorSpace;
  return map;
}

export class Phone extends Group {
  private screenMaterial = new MeshBasicMaterial({ toneMapped: false });
  private front = new Group();
  private back = new Group();
  private plates: { group: Group; glowTo: (glow: number) => void; map: Texture; edge: LineBasicMaterial; glow: number }[] = [];
  film = '';

  /** `light` swaps the see-through, reflective parts for solid ones that phones can draw quickly. */
  constructor(private films: Films, withInside: boolean, light: boolean) {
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
    this.front.add(bezel, screen, camera);
    if (!light) this.front.add(glass);

    if (withInside) {
      for (const kind of ['state', 'architecture', 'data', 'native'] as const) {
        const group = new Group();
        const map = drawing(kind);
        const ink = light
          ? new MeshBasicMaterial({ map: tinted(map) })
          : new MeshStandardMaterial({ color: '#1d2738', metalness: 0.5, roughness: 0.4, emissive: ACCENT, emissiveMap: map, transparent: true, opacity: 0.94 });
        const edge = new LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.4 });
        const outline = new Line(new BufferGeometry().setFromPoints([...rounded(W - 0.1, H - 0.1, 0.4).getPoints(12), rounded(W - 0.1, H - 0.1, 0.4).getPoints(1)[0]]), edge);
        outline.position.z = 0.005;
        group.add(new Mesh(panel(W - 0.1, H - 0.1, 0.4), ink), outline);
        this.plates.push({
          group, edge, glow: 0,
          map: ink instanceof MeshBasicMaterial ? ink.map! : map,
          glowTo: (g) => (ink instanceof MeshBasicMaterial ? ink.color.setScalar(0.62 + g * 0.5) : (ink.emissiveIntensity = 0.32 + g * 1.1)),
        });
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

  /** Upload the drawings and compile the shaders before the first scroll needs them. */
  prepare(renderer: WebGLRenderer, scene: Scene, camera: PerspectiveCamera) {
    this.plates.forEach((p) => {
      p.group.visible = true;
      renderer.initTexture(p.map);
    });
    renderer.compile(scene, camera);
    this.open(0, -1, 1);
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
      p.glowTo(p.glow);
      p.edge.opacity = 0.3 + p.glow * 0.7;
    });
    this.back.position.z = -gap * 2.35;
  }
}

/** Thin lines drifting behind the phone, like live market data. The GPU moves them. */
class Streams extends LineSegments<BufferGeometry, ShaderMaterial> {
  constructor(rows: number) {
    const points: number[] = [];
    for (let k = 0; k < rows; k++) {
      for (let i = 0; i < 90; i++) points.push(i / 90, (k * 25) / (rows - 1), 0, (i + 1) / 90, (k * 25) / (rows - 1), 0);
    }
    super(
      new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(points), 3)),
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { t: { value: 0 }, width: { value: 10 }, alpha: { value: 0 } },
        vertexShader: `uniform float t, width;
          void main() {
            float u = position.x, k = position.y;
            float pinch = 0.25 + abs(u - 0.62) * 1.9;
            float y = (k - 12.5) * 0.3 * pinch + sin(u * 6.0 + t * 0.35 + k * 0.16) * 0.8 + sin(u * 13.0 - t * 0.5 + k * 0.3) * 0.22;
            gl_Position = projectionMatrix * modelViewMatrix * vec4((u - 0.5) * width * 1.6, y, sin(u * 4.0 + k * 0.2) * 1.4, 1.0);
          }`,
        fragmentShader: 'uniform float alpha; void main() { gl_FragColor = vec4(0.5, 0.69, 1.0, alpha); }',
      }),
    );
    this.frustumCulled = false;
    this.position.z = -7;
  }
  update(t: number, width: number, alpha: number) {
    const u = this.material.uniforms;
    u.t.value = t;
    u.width.value = width;
    u.alpha.value = alpha;
  }
}

export class Stage {
  renderer: WebGLRenderer;
  scene = new Scene();
  camera = new PerspectiveCamera(28, 1, 1, 60);
  streams: Streams;
  /** Size of the visible area at the phone's distance. */
  height = 10;
  width = 10;
  /** `density` is the most device pixels drawn per CSS pixel. */
  constructor(canvas: HTMLCanvasElement, public density: number, rows: number) {
    this.streams = new Streams(rows);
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
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, this.density));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.width = this.height * this.camera.aspect;
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
}
