import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Three.js BoxGeometry face order: +X, -X, +Y, -Y, +Z, -Z
// We map: right(4), left(3), top(5), bottom(2), front(1), back(6)
const FACES = [
  { num: 4, color: '#e63946' },
  { num: 3, color: '#4caf50' },
  { num: 5, color: '#9c27b0' },
  { num: 2, color: '#009688' },
  { num: 1, color: '#2196f3' },
  { num: 6, color: '#ff9800' },
];

function makeFaceTexture(num: number, color: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Background fill
  ctx.fillStyle = color + '30';
  ctx.fillRect(0, 0, 256, 256);

  // Thin border
  ctx.strokeStyle = color;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, 244, 244);

  // Face number
  ctx.fillStyle = color;
  ctx.font = 'bold 130px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), 128, 128);

  return new THREE.CanvasTexture(canvas);
}

export default function Cube3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;
    const w = mount.clientWidth || 480;
    const h = mount.clientHeight || 260;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f0f7ff');

    // Camera
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(2.8, 2.2, 3.2);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Cube with textured faces
    const geometry = new THREE.BoxGeometry(1.8, 1.8, 1.8);
    const materials = FACES.map(({ num, color }) =>
      new THREE.MeshBasicMaterial({ map: makeFaceTexture(num, color) })
    );
    const cube = new THREE.Mesh(geometry, materials);
    scene.add(cube);

    // Dark edges on top of faces
    const edges = new THREE.EdgesGeometry(geometry);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x222222 });
    cube.add(new THREE.LineSegments(edges, edgeMat));

    // Orbit controls (drag to rotate, scroll to zoom)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.6;
    controls.minDistance = 2;
    controls.maxDistance = 8;

    // Animation loop
    let raf: number;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const observer = new ResizeObserver(() => {
      const nw = mount.clientWidth;
      const nh = mount.clientHeight || h;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    observer.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      controls.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div style={{ width: '100%' }}>
      <div ref={mountRef} className="canvas3d" style={{ width: '100%', borderRadius: 12, overflow: 'hidden' }} />
      <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#888', marginTop: 10 }}>
        🖱️ Trage pentru a roti • Scroll pentru zoom
      </p>
    </div>
  );
}
