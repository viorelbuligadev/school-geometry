import { useState } from 'react';
import Quiz from '../quiz/Quiz';
import type { QuizQuestion } from '../quiz/Quiz';
import { useLang } from '../../contexts/LanguageContext';
import type { BilingualQuestion } from '../../i18n';
import { toQuiz } from '../../i18n';

const bilingualQuestions: BilingualQuestion[] = [
  {
    visual: (
      <svg width="160" height="110">
        <line x1="80" y1="80" x2="160" y2="80" stroke="#e63946" strokeWidth="3" strokeLinecap="round" />
        <line x1="80" y1="80" x2="130" y2="20" stroke="#e63946" strokeWidth="3" strokeLinecap="round" />
        <path d="M 110 80 A 30 30 0 0 0 93 56" stroke="#e63946" strokeWidth="2" fill="#e6394633" />
        <text x="118" y="72" fontSize="12" fill="#e63946" fontWeight="bold">45°</text>
      </svg>
    ),
    ro: { prompt: 'Ce fel de unghi este acesta?', answers: ['Unghi drept','Unghi obtuz','Unghi ascuțit','Unghi reflex'] },
    en: { prompt: 'What type of angle is this?', answers: ['Right angle','Obtuse angle','Acute angle','Reflex angle'] },
    correct: 2,
  },
  {
    visual: (
      <svg width="140" height="110">
        <line x1="70" y1="80" x2="140" y2="80" stroke="#2196f3" strokeWidth="3" strokeLinecap="round" />
        <line x1="70" y1="80" x2="70" y2="10" stroke="#2196f3" strokeWidth="3" strokeLinecap="round" />
        <rect x="70" y="70" width="10" height="10" fill="none" stroke="#2196f3" strokeWidth="2" />
        <text x="90" y="65" fontSize="12" fill="#2196f3" fontWeight="bold">90°</text>
      </svg>
    ),
    ro: { prompt: 'Ce fel de unghi este acesta?', answers: ['Unghi ascuțit','Unghi drept','Unghi obtuz','Unghi în linie'] },
    en: { prompt: 'What type of angle is this?', answers: ['Acute angle','Right angle','Obtuse angle','Straight angle'] },
    correct: 1,
  },
  {
    visual: (
      <svg width="180" height="110">
        <line x1="80" y1="80" x2="170" y2="80" stroke="#ff9800" strokeWidth="3" strokeLinecap="round" />
        <line x1="80" y1="80" x2="20" y2="25" stroke="#ff9800" strokeWidth="3" strokeLinecap="round" />
        <path d="M 110 80 A 30 30 0 0 0 56 59" stroke="#ff9800" strokeWidth="2" fill="#ff980033" />
        <text x="75" y="55" fontSize="12" fill="#ff9800" fontWeight="bold">130°</text>
      </svg>
    ),
    ro: { prompt: 'Ce fel de unghi este acesta?', answers: ['Unghi ascuțit','Unghi drept','Unghi obtuz','Unghi reflex'] },
    en: { prompt: 'What type of angle is this?', answers: ['Acute angle','Right angle','Obtuse angle','Reflex angle'] },
    correct: 2,
  },
  {
    ro: { prompt: 'Din ce este format un unghi?', answers: ['Două drepte paralele','Două semidrepte cu aceeași origine','Un punct și o dreaptă','Trei segmente'] },
    en: { prompt: 'What is an angle made of?', answers: ['Two parallel lines','Two rays with the same origin','A point and a line','Three segments'] },
    correct: 1,
  },
  {
    ro: { prompt: 'Cum se numește punctul de origine al unui unghi?', answers: ['Latura','Baza','Vârful unghiului','Raza'] },
    en: { prompt: 'What is the origin point of an angle called?', answers: ['Side','Base','Vertex of the angle','Radius'] },
    correct: 2,
  },
];

export default function Angles() {
  const { lang, tr } = useLang();
  const t = tr.angles;
  const [showQuiz, setShowQuiz] = useState(false);
  const questions: QuizQuestion[] = bilingualQuestions.map((q) => toQuiz(q, lang));

  if (showQuiz) return <Quiz questions={questions} onBack={() => setShowQuiz(false)} />;

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h2>{t.title}</h2>
        <button className="btn-quiz" onClick={() => setShowQuiz(true)}>✏️ Test</button>
      </div>

      <div className="definition-box">
        <strong>{t.title}</strong> — {t.def}
        <div style={{ marginTop: 10, display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.9rem' }}>
          <span>🔴 <strong>{t.vertex}</strong></span>
          <span>🔵 <strong>{t.sides}</strong></span>
        </div>
        <div style={{ marginTop: 8, color: '#555', fontSize: '0.85rem' }}>{t.note}</div>
      </div>

      <div className="cards" style={{ marginTop: 24 }}>
        <div className="card">
          <svg width="160" height="120">
            <line x1="80" y1="90" x2="160" y2="90" stroke="#e63946" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="90" x2="125" y2="25" stroke="#e63946" strokeWidth="3" strokeLinecap="round" />
            <path d="M 110 90 A 30 30 0 0 0 96 63" stroke="#e63946" strokeWidth="2" fill="#e6394633" />
            <text x="116" y="80" fontSize="13" fill="#e63946" fontWeight="bold">45°</text>
            <circle cx="80" cy="90" r="5" fill="#e63946" />
            <text x="60" y="108" fontSize="11" fill="#e63946">{t.varf}</text>
          </svg>
          <h3>{t.acute.name}</h3>
          <p>{t.acute.desc}</p>
        </div>

        <div className="card">
          <svg width="160" height="120">
            <line x1="80" y1="90" x2="160" y2="90" stroke="#2196f3" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="90" x2="80" y2="15" stroke="#2196f3" strokeWidth="3" strokeLinecap="round" />
            <rect x="80" y="80" width="10" height="10" fill="none" stroke="#2196f3" strokeWidth="2" />
            <text x="100" y="72" fontSize="13" fill="#2196f3" fontWeight="bold">90°</text>
            <circle cx="80" cy="90" r="5" fill="#2196f3" />
            <text x="60" y="108" fontSize="11" fill="#2196f3">{t.varf}</text>
          </svg>
          <h3>{t.right.name}</h3>
          <p>{t.right.desc}</p>
        </div>

        <div className="card">
          <svg width="170" height="120">
            <line x1="80" y1="90" x2="165" y2="90" stroke="#ff9800" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="90" x2="15" y2="35" stroke="#ff9800" strokeWidth="3" strokeLinecap="round" />
            <path d="M 110 90 A 30 30 0 0 0 56 69" stroke="#ff9800" strokeWidth="2" fill="#ff980033" />
            <text x="68" y="62" fontSize="13" fill="#ff9800" fontWeight="bold">130°</text>
            <circle cx="80" cy="90" r="5" fill="#ff9800" />
            <text x="60" y="108" fontSize="11" fill="#ff9800">{t.varf}</text>
          </svg>
          <h3>{t.obtuse.name}</h3>
          <p>{t.obtuse.desc}</p>
        </div>
      </div>
    </div>
  );
}
