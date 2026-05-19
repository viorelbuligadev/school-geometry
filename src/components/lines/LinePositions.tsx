import { useState } from 'react';
import Quiz from '../quiz/Quiz';
import type { QuizQuestion } from '../quiz/Quiz';
import { useLang } from '../../contexts/LanguageContext';
import type { BilingualQuestion } from '../../i18n';
import { toQuiz } from '../../i18n';

const bilingualQuestions: BilingualQuestion[] = [
  {
    visual: (
      <svg width="200" height="80">
        <line x1="10" y1="30" x2="190" y2="30" stroke="#e63946" strokeWidth="3" />
        <line x1="10" y1="55" x2="190" y2="55" stroke="#2196f3" strokeWidth="3" />
        <polygon points="190,26 202,30 190,34" fill="#e63946" />
        <polygon points="10,26 -2,30 10,34" fill="#e63946" />
        <polygon points="190,51 202,55 190,59" fill="#2196f3" />
        <polygon points="10,51 -2,55 10,59" fill="#2196f3" />
      </svg>
    ),
    ro: { prompt: 'Cum se numesc aceste drepte?', answers: ['Perpendiculare','Coincidente','Paralele','Secante'] },
    en: { prompt: 'What are these lines called?', answers: ['Perpendicular','Coincident','Parallel','Secant'] },
    correct: 2,
  },
  {
    visual: (
      <svg width="140" height="120">
        <line x1="10" y1="60" x2="130" y2="60" stroke="#e63946" strokeWidth="3" />
        <line x1="70" y1="10" x2="70" y2="110" stroke="#2196f3" strokeWidth="3" />
        <rect x="70" y="60" width="10" height="10" fill="none" stroke="#4caf50" strokeWidth="2" />
      </svg>
    ),
    ro: { prompt: 'Ce unghi formează dreptele perpendiculare?', answers: ['45°','60°','90°','180°'] },
    en: { prompt: 'What angle do perpendicular lines form?', answers: ['45°','60°','90°','180°'] },
    correct: 2,
  },
  {
    ro: { prompt: 'Cum notăm că dreapta a este paralelă cu dreapta b?', answers: ['a ⊥ b','a = b','a ∥ b','a + b'] },
    en: { prompt: 'How do we write that line a is parallel to line b?', answers: ['a ⊥ b','a = b','a ∥ b','a + b'] },
    correct: 2,
  },
  {
    ro: { prompt: 'Dreptele paralele...', answers: ['Se intersectează','Formează unghi drept','Nu se întâlnesc niciodată','Se suprapun complet'] },
    en: { prompt: 'Parallel lines...', answers: ['Intersect','Form a right angle','Never meet','Completely overlap'] },
    correct: 2,
  },
  {
    ro: { prompt: 'Cum notăm că dreapta a este perpendiculară pe dreapta b?', answers: ['a ∥ b','a = b','a ⊥ b','a × b'] },
    en: { prompt: 'How do we write that line a is perpendicular to line b?', answers: ['a ∥ b','a = b','a ⊥ b','a × b'] },
    correct: 2,
  },
];

export default function LinePositions() {
  const { lang, tr } = useLang();
  const t = tr.linePositions;
  const [showQuiz, setShowQuiz] = useState(false);
  const questions: QuizQuestion[] = bilingualQuestions.map((q) => toQuiz(q, lang));

  if (showQuiz) return <Quiz questions={questions} onBack={() => setShowQuiz(false)} />;

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h2>{t.title}</h2>
        <button className="btn-quiz" onClick={() => setShowQuiz(true)}>✏️ Test</button>
      </div>
      <div className="cards">
        <div className="card" style={{ maxWidth: 280 }}>
          <svg width="220" height="100">
            <line x1="10" y1="40" x2="200" y2="40" stroke="#e63946" strokeWidth="3" />
            <line x1="10" y1="65" x2="200" y2="65" stroke="#2196f3" strokeWidth="3" />
            <polygon points="200,36 212,40 200,44" fill="#e63946" />
            <polygon points="10,36 -2,40 10,44" fill="#e63946" />
            <polygon points="200,61 212,65 200,69" fill="#2196f3" />
            <polygon points="10,61 -2,65 10,69" fill="#2196f3" />
            <text x="10" y="30" fontSize="13" fill="#e63946" fontWeight="bold">a</text>
            <text x="10" y="85" fontSize="13" fill="#2196f3" fontWeight="bold">b</text>
          </svg>
          <h3>{t.parallel.name}</h3>
          <p>{t.parallel.desc}</p>
          <div className="formula">a ∥ b</div>
        </div>
        <div className="card" style={{ maxWidth: 280 }}>
          <svg width="180" height="120">
            <line x1="10" y1="60" x2="170" y2="60" stroke="#e63946" strokeWidth="3" />
            <line x1="90" y1="10" x2="90" y2="110" stroke="#2196f3" strokeWidth="3" />
            <rect x="90" y="60" width="12" height="12" fill="none" stroke="#4caf50" strokeWidth="2.5" />
            <polygon points="170,56 182,60 170,64" fill="#e63946" />
            <polygon points="10,56 -2,60 10,64" fill="#e63946" />
            <polygon points="86,10 90,-2 94,10" fill="#2196f3" />
            <polygon points="86,110 90,122 94,110" fill="#2196f3" />
            <text x="10" y="50" fontSize="13" fill="#e63946" fontWeight="bold">a</text>
            <text x="100" y="25" fontSize="13" fill="#2196f3" fontWeight="bold">b</text>
          </svg>
          <h3>{t.perpendicular.name}</h3>
          <p>{t.perpendicular.desc}</p>
          <div className="formula">a ⊥ b</div>
        </div>
      </div>
    </div>
  );
}
