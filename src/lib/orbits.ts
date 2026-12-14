import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
} from 'three';

// Reflected strips of studio light move with the surface rather than the viewport.
const vertexShader = `
varying vec3 vNormal;
varying vec3 vEye;
varying vec2 vUv;
void main(){
  vec4 positionView = modelViewMatrix * vec4(position, 1.);
  vNormal = normalMatrix * normal;
  vEye = -positionView.xyz;
  vUv = uv;
  gl_Position = projectionMatrix * positionView;
}`;
const fragmentShader = `
varying vec3 vNormal;
varying vec3 vEye;
varying vec2 vUv;
void main(){
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vEye);
  vec3 r = reflect(-v,n);
  float softbox = pow(max(0.,1.-abs(r.y+.36*r.x-.25)),6.);
  float strip = pow(max(0.,1.-abs(r.x-.44*r.z+.22)),28.);
  float rim = pow(1.-max(0.,dot(n,v)),2.);
  float spec = pow(max(0.,dot(r,normalize(vec3(-.7,.55,1.)))),18.);
  float grain = .92 + .08*sin(vUv.y*480.);
  vec3 amber = vec3(.84,.58,.28);
  vec3 color = amber*(.09+.24*abs(n.y)+softbox*.72+rim*.86)*grain;
  color += vec3(1.,.86,.61)*(strip*.86+spec);
  gl_FragColor = vec4(color,1.);
}`;

export function mountOrbits(canvas: HTMLCanvasElement, host: HTMLElement) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const camera = new PerspectiveCamera(35, 1, 0.1, 30);
  camera.position.z = 9;
  const scene = new Scene();
  const sculpture = new Group();
  scene.add(sculpture);
  const gold = new ShaderMaterial({ vertexShader, fragmentShader });
  const wire = new MeshBasicMaterial({ color: new Color('#bb8d51') });
  const bead = new SphereGeometry(0.068, 24, 16);
  const rings = [1.76, 2.03, 2.36].map((radius, i) => {
    const ring = new Group();
    const tube = new TorusGeometry(radius, [0.068, 0.032, 0.015][i], 18, 180);
    const edge = new TorusGeometry(radius + 0.105, 0.004, 6, 180);
    ring.add(new Mesh(tube, gold), new Mesh(edge, wire));
    const marker = new Mesh(bead, gold);
    ring.add(marker);
    sculpture.add(ring);
    return { ring, marker, radius, tube, edge };
  });
  const dust = new BufferGeometry();
  const coordinates = [];
  for (let i = 0; i < 370; i++) {
    const angle = i * 2.39996;
    const r = 1.4 + (i % 47) / 23;
    coordinates.push(Math.cos(angle) * r, Math.sin(angle) * r, Math.sin(i) * 1.2);
  }
  dust.setAttribute('position', new Float32BufferAttribute(coordinates, 3));
  const flecks = new PointsMaterial({ color: 0xc39961, size: 0.012, transparent: true, opacity: 0.62 });
  const stars = new Points(dust, flecks);
  scene.add(stars);

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0,
    visible = false,
    phase = 0,
    previous = 0;
  let aimX = 0,
    aimY = 0,
    x = 0,
    y = 0;
  function render(now: number) {
    if (!visible || document.hidden) return;
    const still = motion.matches;
    if (!still) {
      frame = requestAnimationFrame(render);
      if (now - previous < 30) return;
      phase += Math.min(50, now - previous) * 0.00032;
      previous = now;
    }
    const scroll = still ? 0 : Math.min(1, Math.max(0, -host.getBoundingClientRect().top / host.clientHeight));
    x += (aimX - x) * 0.095;
    y += (aimY - y) * 0.095;
    sculpture.rotation.set(y * 0.34 + scroll * 0.9, x * 0.38, scroll * 1.8 - 0.3);
    sculpture.scale.setScalar(1 + scroll * 0.53);
    rings.forEach(({ ring, radius, marker }, i) => {
      ring.rotation.set(
        0.42 + 0.23 * i + Math.sin(phase + i) * 0.25,
        0.32 * Math.sin(phase * 0.7 + i * 3),
        i * 0.98 + phase * 0.22,
        'ZXY',
      );
      const angle = phase * (i + 1) * 0.75 + 2.7 * i;
      marker.position.set(radius * Math.cos(angle), radius * Math.sin(angle), 0);
    });
    stars.rotation.z = -phase * 0.12;
    renderer.render(scene, camera);
  }
  function wake() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  }
  const resize = new ResizeObserver(() => {
    const width = canvas.clientWidth;
    if (!width) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(width, width, false);
    wake();
  });
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  function steer(event: PointerEvent) {
    if (motion.matches) return;
    const rect = host.getBoundingClientRect();
    aimX = (2 * (event.clientX - rect.left)) / rect.width - 1;
    aimY = (2 * (event.clientY - rect.top)) / rect.height - 1;
  }
  function reset() {
    aimX = aimY = 0;
  }
  function lost() {
    canvas.hidden = true;
    cancelAnimationFrame(frame);
  }
  function restore() {
    canvas.hidden = false;
    wake();
  }
  resize.observe(canvas);
  watch.observe(host);
  motion.addEventListener('change', wake);
  document.addEventListener('visibilitychange', wake);
  host.addEventListener('pointermove', steer);
  host.addEventListener('pointerleave', reset);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restore);
  host.classList.add('has-orbits');
  return () => {
    host.classList.remove('has-orbits');
    resize.disconnect();
    watch.disconnect();
    cancelAnimationFrame(frame);
    document.removeEventListener('visibilitychange', wake);
    host.removeEventListener('pointermove', steer);
    host.removeEventListener('pointerleave', reset);
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', restore);
    motion.removeEventListener('change', wake);
    rings.forEach(({ tube, edge }) => {
      tube.dispose();
      edge.dispose();
    });
    [bead, dust, gold, wire, flecks].forEach((item) => item.dispose());
    renderer.dispose();
  };
}
