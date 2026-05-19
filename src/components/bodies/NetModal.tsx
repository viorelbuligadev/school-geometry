import { useEffect, useState, lazy, Suspense } from 'react';
import { useLang } from '../../contexts/LanguageContext';

const Body3D = lazy(() => import('./Body3D'));

type NetLabels = {
  top: string; left: string; front: string; right: string; back: string; bottom: string;
  base: string; apex: string; lateral: string; face: string;
  sphereNote1: string; sphereNote2: string;
};

const CubNet = () => (
  <svg width="260" height="200" viewBox="0 0 260 200">
    <rect x="65" y="0" width="65" height="65" fill="#9c27b022" stroke="#9c27b0" strokeWidth="2.5" />
    <text x="97" y="38" textAnchor="middle" fontSize="22" fill="#9c27b0" fontWeight="bold">5</text>
    <rect x="0" y="65" width="65" height="65" fill="#4caf5022" stroke="#4caf50" strokeWidth="2.5" />
    <text x="32" y="103" textAnchor="middle" fontSize="22" fill="#4caf50" fontWeight="bold">3</text>
    <rect x="65" y="65" width="65" height="65" fill="#2196f322" stroke="#2196f3" strokeWidth="2.5" />
    <text x="97" y="103" textAnchor="middle" fontSize="22" fill="#2196f3" fontWeight="bold">1</text>
    <rect x="130" y="65" width="65" height="65" fill="#e6394622" stroke="#e63946" strokeWidth="2.5" />
    <text x="162" y="103" textAnchor="middle" fontSize="22" fill="#e63946" fontWeight="bold">4</text>
    <rect x="195" y="65" width="65" height="65" fill="#ff980022" stroke="#ff9800" strokeWidth="2.5" />
    <text x="227" y="103" textAnchor="middle" fontSize="22" fill="#ff9800" fontWeight="bold">6</text>
    <rect x="65" y="130" width="65" height="65" fill="#00968822" stroke="#009688" strokeWidth="2.5" />
    <text x="97" y="168" textAnchor="middle" fontSize="22" fill="#009688" fontWeight="bold">2</text>
  </svg>
);

const CuboidNet = ({ lbl }: { lbl: NetLabels }) => (
  <svg width="295" height="175" viewBox="0 0 295 175">
    <rect x="55" y="0" width="90" height="55" fill="#9c27b022" stroke="#9c27b0" strokeWidth="2.5" />
    <text x="100" y="33" textAnchor="middle" fontSize="13" fill="#9c27b0" fontWeight="bold">{lbl.top}</text>
    <rect x="0" y="55" width="55" height="60" fill="#4caf5022" stroke="#4caf50" strokeWidth="2.5" />
    <text x="27" y="90" textAnchor="middle" fontSize="12" fill="#4caf50" fontWeight="bold">{lbl.left}</text>
    <rect x="55" y="55" width="90" height="60" fill="#2196f322" stroke="#2196f3" strokeWidth="2.5" />
    <text x="100" y="90" textAnchor="middle" fontSize="13" fill="#2196f3" fontWeight="bold">{lbl.front}</text>
    <rect x="145" y="55" width="55" height="60" fill="#e6394622" stroke="#e63946" strokeWidth="2.5" />
    <text x="172" y="90" textAnchor="middle" fontSize="12" fill="#e63946" fontWeight="bold">{lbl.right}</text>
    <rect x="200" y="55" width="90" height="60" fill="#ff980022" stroke="#ff9800" strokeWidth="2.5" />
    <text x="245" y="90" textAnchor="middle" fontSize="12" fill="#ff9800" fontWeight="bold">{lbl.back}</text>
    <rect x="55" y="115" width="90" height="55" fill="#00968822" stroke="#009688" strokeWidth="2.5" />
    <text x="100" y="148" textAnchor="middle" fontSize="13" fill="#009688" fontWeight="bold">{lbl.bottom}</text>
  </svg>
);

const SferaNet = ({ lbl }: { lbl: NetLabels }) => (
  <svg width="260" height="160" viewBox="0 0 260 160">
    {Array.from({ length: 8 }).map((_, i) => (
      <ellipse key={i} cx={16 + i * 29} cy={75} rx={12} ry={65}
        fill={`hsl(${i * 45}, 55%, 85%)`} stroke="#9c27b0" strokeWidth="1.5" />
    ))}
    <text x="130" y="148" textAnchor="middle" fontSize="12" fill="#777" fontStyle="italic">
      {lbl.sphereNote1}
    </text>
    <text x="130" y="163" textAnchor="middle" fontSize="11" fill="#aaa">
      {lbl.sphereNote2}
    </text>
  </svg>
);

const CilindruNet = ({ lbl }: { lbl: NetLabels }) => (
  <svg width="225" height="210" viewBox="0 0 225 210">
    <circle cx="112" cy="38" r="35" fill="#ff980033" stroke="#ff9800" strokeWidth="2.5" />
    <text x="112" y="43" textAnchor="middle" fontSize="11" fill="#ff9800" fontWeight="bold">{lbl.base}</text>
    <rect x="0" y="73" width="220" height="70" fill="#2196f322" stroke="#2196f3" strokeWidth="2.5" />
    <text x="110" y="113" textAnchor="middle" fontSize="13" fill="#2196f3" fontWeight="bold">{lbl.lateral}</text>
    <circle cx="112" cy="178" r="35" fill="#ff980033" stroke="#ff9800" strokeWidth="2.5" />
    <text x="112" y="183" textAnchor="middle" fontSize="11" fill="#ff9800" fontWeight="bold">{lbl.base}</text>
    <line x1="0" y1="73" x2="0" y2="143" stroke="#2196f3" strokeWidth="1" strokeDasharray="4,3" />
    <line x1="220" y1="73" x2="220" y2="143" stroke="#2196f3" strokeWidth="1" strokeDasharray="4,3" />
  </svg>
);

const ConNet = ({ lbl }: { lbl: NetLabels }) => {
  // halfAngle=55° keeps sector within 230px width; R=105 gives good proportions
  const cx = 115, cy = 15, R = 105, halfAngle = 55 * Math.PI / 180;
  const x1 = (cx - R * Math.sin(halfAngle)).toFixed(1); // ≈ 29
  const y1 = (cy + R * Math.cos(halfAngle)).toFixed(1); // ≈ 75
  const x2 = (cx + R * Math.sin(halfAngle)).toFixed(1); // ≈ 201
  return (
    <svg width="230" height="235" viewBox="0 0 230 235">
      <path d={`M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 0 0 ${x2} ${y1} Z`}
        fill="#4caf5022" stroke="#4caf50" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="4" fill="#4caf50" />
      <text x={cx + 8} y={cy + 4} fontSize="11" fill="#4caf50">{lbl.apex}</text>
      <text x={cx} y={cy + 48} textAnchor="middle" fontSize="12" fill="#4caf50" fontWeight="bold">{lbl.lateral}</text>
      <circle cx={cx} cy="190" r="36" fill="#e6394622" stroke="#e63946" strokeWidth="2.5" />
      <text x={cx} y="195" textAnchor="middle" fontSize="12" fill="#e63946" fontWeight="bold">{lbl.base}</text>
    </svg>
  );
};

const PiramidaNet = ({ lbl }: { lbl: NetLabels }) => (
  <svg width="210" height="210" viewBox="0 0 210 210">
    <rect x="62" y="62" width="72" height="72" fill="#e6394622" stroke="#e63946" strokeWidth="2.5" />
    <text x="98" y="103" textAnchor="middle" fontSize="12" fill="#e63946" fontWeight="bold">{lbl.base}</text>
    <polygon points="62,62 134,62 98,8" fill="#2196f322" stroke="#2196f3" strokeWidth="2.5" />
    <text x="98" y="48" textAnchor="middle" fontSize="11" fill="#2196f3" fontWeight="bold">{lbl.face}</text>
    <polygon points="134,62 134,134 192,98" fill="#ff980022" stroke="#ff9800" strokeWidth="2.5" />
    <text x="162" y="102" textAnchor="middle" fontSize="11" fill="#ff9800" fontWeight="bold">{lbl.face}</text>
    <polygon points="62,134 134,134 98,192" fill="#4caf5022" stroke="#4caf50" strokeWidth="2.5" />
    <text x="98" y="172" textAnchor="middle" fontSize="11" fill="#4caf50" fontWeight="bold">{lbl.face}</text>
    <polygon points="62,62 62,134 4,98" fill="#9c27b022" stroke="#9c27b0" strokeWidth="2.5" />
    <text x="34" y="102" textAnchor="middle" fontSize="11" fill="#9c27b0" fontWeight="bold">{lbl.face}</text>
  </svg>
);

const COLORS: Record<string, string> = {
  Cubul: '#1a4fa0', Cuboidul: '#009688', Sfera: '#9c27b0',
  Cilindrul: '#ff9800', Conul: '#4caf50', Piramida: '#e63946',
};

const HAS_3D: Record<string, boolean> = {
  Cubul: true, Cuboidul: true, Sfera: true, Cilindrul: true, Conul: true, Piramida: true,
};

type Props = { bodyName: string; onClose: () => void };

export default function NetModal({ bodyName, onClose }: Props) {
  const { tr } = useLang();
  const m = tr.modal;
  const lbl = m.netLabels;
  const [tab, setTab] = useState<'net' | '3d'>('net');

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => { setTab('net'); }, [bodyName]);

  const color = COLORS[bodyName];
  if (!color) return null;

  const description = m.nets[bodyName as keyof typeof m.nets];
  const displayName = m.bodyNames[bodyName as keyof typeof m.bodyNames] ?? bodyName;
  const has3d = HAS_3D[bodyName] ?? false;

  const netSvg: Record<string, React.ReactNode> = {
    Cubul:    <CubNet />,
    Cuboidul: <CuboidNet lbl={lbl} />,
    Sfera:    <SferaNet lbl={lbl} />,
    Cilindrul:<CilindruNet lbl={lbl} />,
    Conul:    <ConNet lbl={lbl} />,
    Piramida: <PiramidaNet lbl={lbl} />,
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        <h3 className="modal-title" style={{ color }}>
          {tab === 'net' ? m.netTitle : m.view3dTitle} {displayName}
        </h3>
        <p className="modal-subtitle">{description}</p>

        {has3d && (
          <div className="modal-tabs">
            <button className={`modal-tab ${tab === 'net' ? 'active' : ''}`} onClick={() => setTab('net')}>
              {m.netTab}
            </button>
            <button className={`modal-tab ${tab === '3d' ? 'active' : ''}`} onClick={() => setTab('3d')}>
              {m.view3d}
            </button>
          </div>
        )}

        {tab === 'net' && <div className="net-svg-container">{netSvg[bodyName]}</div>}

        {tab === '3d' && (
          <Suspense fallback={
            <div className="net-svg-container" style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
              {m.loading}
            </div>
          }>
            <Body3D bodyName={bodyName} />
          </Suspense>
        )}

        <p className="modal-hint">{m.closeHint}</p>
      </div>
    </div>
  );
}
