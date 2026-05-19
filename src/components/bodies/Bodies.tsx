import { useState } from 'react';
import Quiz from '../quiz/Quiz';
import type { QuizQuestion } from '../quiz/Quiz';
import NetModal from './NetModal';
import { useLang } from '../../contexts/LanguageContext';
import type { BilingualQuestion } from '../../i18n';
import { toQuiz } from '../../i18n';

const bilingualQuestions: BilingualQuestion[] = [
  {
    visual: (
      <svg width="130" height="120">
        <rect x="20" y="30" width="75" height="75" fill="#1a4fa022" stroke="#1a4fa0" strokeWidth="2" />
        <polygon points="20,30 40,10 115,10 95,30" fill="#1a4fa033" stroke="#1a4fa0" strokeWidth="2" />
        <polygon points="95,30 115,10 115,85 95,105" fill="#1a4fa044" stroke="#1a4fa0" strokeWidth="2" />
        <line x1="20" y1="105" x2="40" y2="85" stroke="#1a4fa0" strokeWidth="1.5" strokeDasharray="4,3" />
        <line x1="40" y1="85" x2="115" y2="85" stroke="#1a4fa0" strokeWidth="1.5" strokeDasharray="4,3" />
        <line x1="40" y1="10" x2="40" y2="85" stroke="#1a4fa0" strokeWidth="1.5" strokeDasharray="4,3" />
      </svg>
    ),
    ro: { prompt: 'Câte fețe are un cub?', answers: ['4','6','8','12'] },
    en: { prompt: 'How many faces does a cube have?', answers: ['4','6','8','12'] },
    correct: 1,
  },
  {
    visual: (
      <svg width="140" height="120">
        <ellipse cx="70" cy="25" rx="55" ry="15" fill="#ff980022" stroke="#ff9800" strokeWidth="2" />
        <ellipse cx="70" cy="100" rx="55" ry="15" fill="#ff980044" stroke="#ff9800" strokeWidth="2" />
        <line x1="15" y1="25" x2="15" y2="100" stroke="#ff9800" strokeWidth="2" />
        <line x1="125" y1="25" x2="125" y2="100" stroke="#ff9800" strokeWidth="2" />
      </svg>
    ),
    ro: { prompt: 'Câte baze are un cilindru?', answers: ['0','1','2','3'] },
    en: { prompt: 'How many bases does a cylinder have?', answers: ['0','1','2','3'] },
    correct: 2,
  },
  {
    ro: { prompt: 'Cu ce obiect poți asemăna o sferă?', answers: ['Un pachet de unt','O minge','O doză de suc','Un zar'] },
    en: { prompt: 'What object can you compare a sphere to?', answers: ['A block of butter','A ball','A soda can','A dice'] },
    correct: 1,
  },
  {
    ro: { prompt: 'Câte vârfuri are o piramidă cu baza pătrat?', answers: ['4','5','8','12'] },
    en: { prompt: 'How many vertices does a square pyramid have?', answers: ['4','5','8','12'] },
    correct: 1,
  },
  {
    visual: (
      <svg width="130" height="120">
        <rect x="20" y="30" width="75" height="75" fill="#e6394622" stroke="#e63946" strokeWidth="2" />
        <polygon points="20,30 40,10 115,10 95,30" fill="#e6394633" stroke="#e63946" strokeWidth="2" />
        <polygon points="95,30 115,10 115,85 95,105" fill="#e6394444" stroke="#e63946" strokeWidth="2" />
      </svg>
    ),
    ro: { prompt: 'Cum se numește acest corp geometric?', answers: ['Cuboid','Sferă','Piramidă','Cub'] },
    en: { prompt: 'What is this geometric solid called?', answers: ['Cuboid','Sphere','Pyramid','Cube'] },
    correct: 3,
  },
];

export default function Bodies() {
  const { lang, tr } = useLang();
  const t = tr.bodies;
  const lbl = t.svgLabels;
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedBody, setSelectedBody] = useState<string | null>(null);
  const questions: QuizQuestion[] = bilingualQuestions.map((q) => toQuiz(q, lang));

  // Body data with translated text but fixed Romanian keys for modal lookup
  const bodies = [
    {
      key: 'Cubul', color: '#1a4fa0',
      name: t.cube.name, facts: t.cube.facts, analogy: t.cube.analogy,
      svg: (
        <svg width="140" height="130">
          <rect x="20" y="35" width="80" height="80" fill="#1a4fa022" stroke="#1a4fa0" strokeWidth="2.5" />
          <polygon points="20,35 42,12 122,12 100,35" fill="#1a4fa033" stroke="#1a4fa0" strokeWidth="2.5" />
          <polygon points="100,35 122,12 122,92 100,115" fill="#1a4fa044" stroke="#1a4fa0" strokeWidth="2.5" />
          <line x1="20" y1="115" x2="42" y2="92" stroke="#1a4fa0" strokeWidth="1.5" strokeDasharray="5,3" />
          <line x1="42" y1="92" x2="122" y2="92" stroke="#1a4fa0" strokeWidth="1.5" strokeDasharray="5,3" />
          <line x1="42" y1="12" x2="42" y2="92" stroke="#1a4fa0" strokeWidth="1.5" strokeDasharray="5,3" />
          <text x="78" y="14" fontSize="10" fill="#1a4fa0" textAnchor="middle">{lbl.edge}</text>
          <text x="130" y="50" fontSize="10" fill="#1a4fa0">{lbl.face}</text>
        </svg>
      ),
    },
    {
      key: 'Cuboidul', color: '#009688',
      name: t.cuboid.name, facts: t.cuboid.facts, analogy: t.cuboid.analogy,
      svg: (
        <svg width="160" height="120">
          <rect x="10" y="35" width="110" height="70" fill="#00968822" stroke="#009688" strokeWidth="2.5" />
          <polygon points="10,35 30,15 140,15 120,35" fill="#00968833" stroke="#009688" strokeWidth="2.5" />
          <polygon points="120,35 140,15 140,85 120,105" fill="#00968844" stroke="#009688" strokeWidth="2.5" />
          <line x1="10" y1="105" x2="30" y2="85" stroke="#009688" strokeWidth="1.5" strokeDasharray="5,3" />
          <line x1="30" y1="85" x2="140" y2="85" stroke="#009688" strokeWidth="1.5" strokeDasharray="5,3" />
          <line x1="30" y1="15" x2="30" y2="85" stroke="#009688" strokeWidth="1.5" strokeDasharray="5,3" />
        </svg>
      ),
    },
    {
      key: 'Sfera', color: '#9c27b0',
      name: t.sphere.name, facts: t.sphere.facts, analogy: t.sphere.analogy,
      svg: (
        <svg width="130" height="130">
          <circle cx="65" cy="65" r="55" fill="#9c27b022" stroke="#9c27b0" strokeWidth="2.5" />
          <ellipse cx="65" cy="65" rx="55" ry="18" fill="none" stroke="#9c27b0" strokeWidth="1.5" strokeDasharray="5,3" />
          <ellipse cx="65" cy="65" rx="18" ry="55" fill="none" stroke="#9c27b0" strokeWidth="1.5" strokeDasharray="5,3" />
        </svg>
      ),
    },
    {
      key: 'Cilindrul', color: '#ff9800',
      name: t.cylinder.name, facts: t.cylinder.facts, analogy: t.cylinder.analogy,
      svg: (
        <svg width="140" height="130">
          <ellipse cx="70" cy="28" rx="55" ry="16" fill="#ff980033" stroke="#ff9800" strokeWidth="2.5" />
          <text x="70" y="33" fontSize="10" fill="#ff9800" textAnchor="middle" fontWeight="bold">{lbl.base}</text>
          <rect x="15" y="28" width="110" height="78" fill="#ff980022" stroke="none" />
          <line x1="15" y1="28" x2="15" y2="106" stroke="#ff9800" strokeWidth="2.5" />
          <line x1="125" y1="28" x2="125" y2="106" stroke="#ff9800" strokeWidth="2.5" />
          <ellipse cx="70" cy="106" rx="55" ry="16" fill="#ff980044" stroke="#ff9800" strokeWidth="2.5" />
          <text x="70" y="111" fontSize="10" fill="#ff9800" textAnchor="middle" fontWeight="bold">{lbl.base}</text>
        </svg>
      ),
    },
    {
      key: 'Conul', color: '#4caf50',
      name: t.cone.name, facts: t.cone.facts, analogy: t.cone.analogy,
      svg: (
        <svg width="140" height="130">
          <ellipse cx="70" cy="108" rx="55" ry="16" fill="#4caf5044" stroke="#4caf50" strokeWidth="2.5" />
          <line x1="15" y1="108" x2="70" y2="15" stroke="#4caf50" strokeWidth="2.5" />
          <line x1="125" y1="108" x2="70" y2="15" stroke="#4caf50" strokeWidth="2.5" />
          <circle cx="70" cy="15" r="5" fill="#4caf50" />
          <text x="58" y="10" fontSize="10" fill="#4caf50">{lbl.apex}</text>
          <text x="35" y="122" fontSize="10" fill="#4caf50">{lbl.base}</text>
        </svg>
      ),
    },
    {
      key: 'Piramida', color: '#e63946',
      name: t.pyramid.name, facts: t.pyramid.facts, analogy: t.pyramid.analogy,
      svg: (
        <svg width="150" height="130">
          <polygon points="20,105 130,105 80,15" fill="#e6394622" stroke="#e63946" strokeWidth="2.5" />
          <polygon points="20,105 75,115 80,15" fill="#e6394633" stroke="#e63946" strokeWidth="2.5" />
          <polygon points="130,105 75,115 80,15" fill="#e6394444" stroke="#e63946" strokeWidth="2" />
          <line x1="20" y1="105" x2="75" y2="115" stroke="#e63946" strokeWidth="1.5" strokeDasharray="5,3" />
          <line x1="75" y1="115" x2="130" y2="105" stroke="#e63946" strokeWidth="1.5" strokeDasharray="5,3" />
          <line x1="75" y1="115" x2="80" y2="15" stroke="#e63946" strokeWidth="1.5" strokeDasharray="5,3" />
          <text x="75" y="10" fontSize="10" fill="#e63946" textAnchor="middle">{lbl.apex}</text>
          <text x="50" y="120" fontSize="9" fill="#e63946">{lbl.base}</text>
          <text x="120" y="92" fontSize="9" fill="#e63946">{lbl.face}</text>
        </svg>
      ),
    },
  ];

  if (showQuiz) return <Quiz questions={questions} onBack={() => setShowQuiz(false)} />;

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h2>{t.title}</h2>
        <button className="btn-quiz" onClick={() => setShowQuiz(true)}>✏️ Test</button>
      </div>
      <p style={{ textAlign: 'center', color: '#555', marginBottom: 24, fontSize: '0.9rem' }}>{t.hint}</p>
      <div className="cards">
        {bodies.map((b) => (
          <div
            className="card body-card card-clickable"
            key={b.key}
            style={{ borderColor: b.color + '88', maxWidth: 240 }}
            onClick={() => setSelectedBody(b.key)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSelectedBody(b.key)}
          >
            <div className="card-net-hint" style={{ color: b.color }}>{t.netHint}</div>
            {b.svg}
            <h3 style={{ color: b.color }}>{b.name}</h3>
            <ul className="body-facts">
              {b.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p style={{ fontStyle: 'italic', marginTop: 8 }}>{b.analogy}</p>
          </div>
        ))}
      </div>

      {selectedBody && (
        <NetModal bodyName={selectedBody} onClose={() => setSelectedBody(null)} />
      )}
    </div>
  );
}
