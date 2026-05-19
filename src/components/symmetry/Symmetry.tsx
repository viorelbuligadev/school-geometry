import { useState } from 'react';
import Quiz from '../quiz/Quiz';
import type { QuizQuestion } from '../quiz/Quiz';
import { useLang } from '../../contexts/LanguageContext';
import type { BilingualQuestion } from '../../i18n';
import { toQuiz } from '../../i18n';

const bilingualQuestions: BilingualQuestion[] = [
  {
    visual: (
      <svg width="120" height="120">
        <rect x="20" y="20" width="80" height="80" fill="#e6394622" stroke="#e63946" strokeWidth="2.5" />
      </svg>
    ),
    ro: { prompt: 'Câte axe de simetrie are un pătrat?', answers: ['1','2','3','4'] },
    en: { prompt: 'How many axes of symmetry does a square have?', answers: ['1','2','3','4'] },
    correct: 3,
  },
  {
    visual: (
      <svg width="160" height="90">
        <rect x="10" y="15" width="140" height="60" fill="#2196f322" stroke="#2196f3" strokeWidth="2.5" />
      </svg>
    ),
    ro: { prompt: 'Câte axe de simetrie are un dreptunghi?', answers: ['1','2','4','0'] },
    en: { prompt: 'How many axes of symmetry does a rectangle have?', answers: ['1','2','4','0'] },
    correct: 1,
  },
  {
    visual: (
      <svg width="100" height="100">
        <circle cx="50" cy="50" r="42" fill="#9c27b022" stroke="#9c27b0" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="3" fill="#9c27b0" />
      </svg>
    ),
    ro: { prompt: 'Câte axe de simetrie are un cerc?', answers: ['1','2','4','Infinit'] },
    en: { prompt: 'How many axes of symmetry does a circle have?', answers: ['1','2','4','Infinite'] },
    correct: 3,
  },
  {
    ro: { prompt: 'Ce face o axă de simetrie?', answers: ['Mărește figura','Colorează figura','Împarte figura în două jumătăți identice','Rotește figura'] },
    en: { prompt: 'What does an axis of symmetry do?', answers: ['Enlarges the figure','Colors the figure','Divides the figure into two identical halves','Rotates the figure'] },
    correct: 2,
  },
  {
    visual: (
      <svg width="140" height="120">
        <polygon points="70,10 130,110 10,110" fill="#4caf5022" stroke="#4caf50" strokeWidth="2.5" />
      </svg>
    ),
    ro: { prompt: 'Câte axe de simetrie are un triunghi echilateral?', answers: ['1','2','3','6'] },
    en: { prompt: 'How many axes of symmetry does an equilateral triangle have?', answers: ['1','2','3','6'] },
    correct: 2,
  },
];

function SymmetryCard({ name, desc, children }: { name: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="card" style={{ maxWidth: 260 }}>
      {children}
      <h3>{name}</h3>
      <p>{desc}</p>
    </div>
  );
}

export default function Symmetry() {
  const { lang, tr } = useLang();
  const t = tr.symmetry;
  const [showQuiz, setShowQuiz] = useState(false);
  const questions: QuizQuestion[] = bilingualQuestions.map((q) => toQuiz(q, lang));

  if (showQuiz) return <Quiz questions={questions} onBack={() => setShowQuiz(false)} />;

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h2>{t.title}</h2>
        <button className="btn-quiz" onClick={() => setShowQuiz(true)}>✏️ Test</button>
      </div>
      <p style={{ textAlign: 'center', color: '#555', marginBottom: 24 }}>{t.intro}</p>
      <div className="cards">

        <SymmetryCard name={t.square.name} desc={t.square.desc}>
          <svg width="160" height="160">
            <rect x="30" y="30" width="100" height="100" fill="#e6394622" stroke="#e63946" strokeWidth="2.5" />
            <line x1="80" y1="10" x2="80" y2="150" stroke="#e63946" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="10" y1="80" x2="150" y2="80" stroke="#e63946" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="10" y1="10" x2="150" y2="150" stroke="#2196f3" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="150" y1="10" x2="10" y2="150" stroke="#2196f3" strokeWidth="1.5" strokeDasharray="6,3" />
          </svg>
        </SymmetryCard>

        <SymmetryCard name={t.rectangle.name} desc={t.rectangle.desc}>
          <svg width="180" height="120">
            <rect x="10" y="20" width="160" height="80" fill="#2196f322" stroke="#2196f3" strokeWidth="2.5" />
            <line x1="90" y1="5" x2="90" y2="115" stroke="#2196f3" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="0" y1="60" x2="180" y2="60" stroke="#e63946" strokeWidth="1.5" strokeDasharray="6,3" />
          </svg>
        </SymmetryCard>

        <SymmetryCard name={t.triangle.name} desc={t.triangle.desc}>
          <svg width="160" height="150">
            <polygon points="80,10 150,130 10,130" fill="#4caf5022" stroke="#4caf50" strokeWidth="2.5" />
            <line x1="80" y1="10" x2="80" y2="130" stroke="#4caf50" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="150" y1="130" x2="45" y2="70" stroke="#ff9800" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="10" y1="130" x2="115" y2="70" stroke="#9c27b0" strokeWidth="1.5" strokeDasharray="6,3" />
          </svg>
        </SymmetryCard>

        <SymmetryCard name={t.circle.name} desc={t.circle.desc}>
          <svg width="140" height="140">
            <circle cx="70" cy="70" r="55" fill="#9c27b022" stroke="#9c27b0" strokeWidth="2.5" />
            <line x1="70" y1="10" x2="70" y2="130" stroke="#9c27b0" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="10" y1="70" x2="130" y2="70" stroke="#e63946" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="20" y1="20" x2="120" y2="120" stroke="#ff9800" strokeWidth="1.5" strokeDasharray="6,3" />
            <line x1="120" y1="20" x2="20" y2="120" stroke="#4caf50" strokeWidth="1.5" strokeDasharray="6,3" />
            <circle cx="70" cy="70" r="4" fill="#9c27b0" />
          </svg>
        </SymmetryCard>

        <SymmetryCard name={t.trapezoid.name} desc={t.trapezoid.desc}>
          <svg width="160" height="120">
            <polygon points="50,15 110,15 145,105 15,105" fill="#ff980022" stroke="#ff9800" strokeWidth="2.5" />
            <line x1="80" y1="5" x2="80" y2="115" stroke="#ff9800" strokeWidth="1.5" strokeDasharray="6,3" />
          </svg>
        </SymmetryCard>

      </div>
    </div>
  );
}
