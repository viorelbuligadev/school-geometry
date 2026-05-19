import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { useLang } from '../../contexts/LanguageContext';

// --- helpers ---

function makeTexture(label: string, bg: string, fg: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 246);
  const fs = label.length > 4 ? 58 : label.length > 2 ? 82 : 120;
  ctx.fillStyle = fg;
  ctx.font = `bold ${fs}px Segoe UI, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

function texMat(label: string, bg: string, fg: string) {
  return new THREE.MeshBasicMaterial({ map: makeTexture(label, bg, fg) });
}

function stdMat(color: number, opacity = 1): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    transparent: opacity < 1,
    opacity,
    side: THREE.DoubleSide,
  });
}

function addEdges(parent: THREE.Object3D, geo: THREE.BufferGeometry, color = 0x222222) {
  parent.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({ color })
  ));
}

function addLights(scene: THREE.Scene) {
  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const d1 = new THREE.DirectionalLight(0xffffff, 1.2);
  d1.position.set(5, 8, 5);
  scene.add(d1);
  const d2 = new THREE.DirectionalLight(0xffffff, 0.35);
  d2.position.set(-4, -3, -5);
  scene.add(d2);
}

// --- body builders ---

function buildCub(scene: THREE.Scene) {
  // BoxGeometry face order: +X, -X, +Y, -Y, +Z, -Z → right(4), left(3), top(5), bottom(2), front(1), back(6)
  const f = [
    { l: '4', bg: '#e6394618', fg: '#e63946' },
    { l: '3', bg: '#4caf5018', fg: '#4caf50' },
    { l: '5', bg: '#9c27b018', fg: '#9c27b0' },
    { l: '2', bg: '#00968818', fg: '#009688' },
    { l: '1', bg: '#2196f318', fg: '#2196f3' },
    { l: '6', bg: '#ff980018', fg: '#ff9800' },
  ];
  const geo = new THREE.BoxGeometry(1.8, 1.8, 1.8);
  const mesh = new THREE.Mesh(geo, f.map(x => texMat(x.l, x.bg, x.fg)));
  addEdges(mesh, geo);
  scene.add(mesh);
}

function buildCuboid(scene: THREE.Scene) {
  const f = [
    { l: 'DR',    bg: '#e6394618', fg: '#e63946' },
    { l: 'ST',    bg: '#4caf5018', fg: '#4caf50' },
    { l: 'SUS',   bg: '#9c27b018', fg: '#9c27b0' },
    { l: 'JOS',   bg: '#00968818', fg: '#009688' },
    { l: 'FAȚĂ',  bg: '#2196f318', fg: '#2196f3' },
    { l: 'SPATE', bg: '#ff980018', fg: '#ff9800' },
  ];
  const geo = new THREE.BoxGeometry(2.6, 1.4, 1.8);
  const mesh = new THREE.Mesh(geo, f.map(x => texMat(x.l, x.bg, x.fg)));
  addEdges(mesh, geo);
  scene.add(mesh);
}

function buildSfera(scene: THREE.Scene) {
  addLights(scene);
  // Semi-transparent solid sphere
  scene.add(new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 48, 48),
    stdMat(0x9c27b0, 0.45)
  ));
  // Wireframe grid overlay (latitude + longitude)
  scene.add(new THREE.Mesh(
    new THREE.SphereGeometry(1.31, 16, 10),
    new THREE.MeshBasicMaterial({ color: 0x9c27b0, wireframe: true, transparent: true, opacity: 0.4 })
  ));
  // Bold equatorial ring
  scene.add(new THREE.Mesh(
    new THREE.TorusGeometry(1.31, 0.025, 8, 80),
    new THREE.MeshBasicMaterial({ color: 0x7b1fa2 })
  ));
}

function buildCilindru(scene: THREE.Scene) {
  addLights(scene);
  // CylinderGeometry groups: 0=lateral, 1=top cap, 2=bottom cap
  const geo = new THREE.CylinderGeometry(0.85, 0.85, 2.2, 64, 1, false);
  const mesh = new THREE.Mesh(geo, [
    stdMat(0x2196f3, 0.55),
    stdMat(0xff9800),
    stdMat(0xff9800),
  ]);
  addEdges(mesh, geo);
  scene.add(mesh);
}

function buildCon(scene: THREE.Scene) {
  addLights(scene);
  // ConeGeometry groups: 0=lateral, 1=bottom cap
  const geo = new THREE.ConeGeometry(1.0, 2.4, 64, 1, false);
  const mesh = new THREE.Mesh(geo, [
    stdMat(0x4caf50, 0.6),
    stdMat(0xe63946),
  ]);
  addEdges(mesh, geo);
  scene.add(mesh);
}

function buildPiramida(scene: THREE.Scene) {
  addLights(scene);

  const apex: [number, number, number] = [0, 1.5, 0];
  const bl:   [number, number, number] = [-1, -0.85, -1]; // back-left
  const br:   [number, number, number] = [1,  -0.85, -1]; // back-right
  const fr:   [number, number, number] = [1,  -0.85,  1]; // front-right
  const fl:   [number, number, number] = [-1, -0.85,  1]; // front-left

  const verts = new Float32Array([
    // Group 0 — Base (square, 2 triangles)
    ...bl, ...fr, ...br,
    ...bl, ...fl, ...fr,
    // Group 1 — Front face
    ...fl, ...fr, ...apex,
    // Group 2 — Right face
    ...fr, ...br, ...apex,
    // Group 3 — Back face
    ...br, ...bl, ...apex,
    // Group 4 — Left face
    ...bl, ...fl, ...apex,
  ]);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.addGroup(0,  6, 0);
  geo.addGroup(6,  3, 1);
  geo.addGroup(9,  3, 2);
  geo.addGroup(12, 3, 3);
  geo.addGroup(15, 3, 4);
  geo.computeVertexNormals();

  scene.add(new THREE.Mesh(geo, [
    stdMat(0xe63946),  // base  — red
    stdMat(0x2196f3),  // front — blue
    stdMat(0xff9800),  // right — orange
    stdMat(0x4caf50),  // back  — green
    stdMat(0x9c27b0),  // left  — purple
  ]));

  // Manual wireframe edges
  const edgePts = new Float32Array([
    ...bl, ...br,   ...br, ...fr,   ...fr, ...fl,   ...fl, ...bl,   // base square
    ...bl, ...apex, ...br, ...apex, ...fr, ...apex, ...fl, ...apex,  // lateral
  ]);
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePts, 3));
  scene.add(new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: 0x222222 })));
}

// --- builders map ---
const BUILDERS: Record<string, (s: THREE.Scene) => void> = {
  Cubul:    buildCub,
  Cuboidul: buildCuboid,
  Sfera:    buildSfera,
  Cilindrul: buildCilindru,
  Conul:    buildCon,
  Piramida: buildPiramida,
};

// --- component ---
export default function Body3D({ bodyName }: { bodyName: string }) {
  const { tr } = useLang();
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;
    const w = mount.clientWidth || 480;
    const h = mount.clientHeight || 260;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f0f7ff');

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(2.8, 2.0, 3.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    BUILDERS[bodyName]?.(scene);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.6;
    controls.minDistance = 2;
    controls.maxDistance = 9;

    let raf: number;
    const animate = () => { raf = requestAnimationFrame(animate); controls.update(); renderer.render(scene, camera); };
    animate();

    const ro = new ResizeObserver(() => {
      const nw = mount.clientWidth;
      const nh = mount.clientHeight || h;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [bodyName]);

  return (
    <div style={{ width: '100%' }}>
      <div ref={mountRef} className="canvas3d" style={{ width: '100%', borderRadius: 12, overflow: 'hidden' }} />
      <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#888', marginTop: 10 }}>
        {tr.modal.rotate}
      </p>
    </div>
  );
}
