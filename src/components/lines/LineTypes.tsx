import { useState } from 'react';
import Quiz from '../quiz/Quiz';
import type { QuizQuestion } from '../quiz/Quiz';
import { useLang } from '../../contexts/LanguageContext';
import type { BilingualQuestion } from '../../i18n';
import { toQuiz } from '../../i18n';

const bilingualQuestions: BilingualQuestion[] = [
  {
    visual: (
      <svg width="200" height="60">
        <line x1="30" y1="30" x2="170" y2="30" stroke="#4caf50" strokeWidth="3" strokeLinecap="round" />
        <circle cx="30" cy="30" r="6" fill="#4caf50" />
        <circle cx="170" cy="30" r="6" fill="#4caf50" />
      </svg>
    ),
    ro: { prompt: 'Ce tip de linie are două capete?', answers: ['Dreaptă','Semidreaptă','Segment','Linie frântă'] },
    en: { prompt: 'What type of line has two endpoints?', answers: ['Line','Ray','Segment','Broken line'] },
    correct: 2,
  },
  {
    visual: (
      <svg width="100" height="120">
        <line x1="50" y1="10" x2="50" y2="110" stroke="#e63946" strokeWidth="3" strokeLinecap="round" />
        <polygon points="46,10 50,-2 54,10" fill="#e63946" />
        <polygon points="46,110 50,122 54,110" fill="#e63946" />
      </svg>
    ),
    ro: { prompt: 'Cum se numește această poziție a dreptei?', answers: ['Orizontală','Oblică','Verticală','Curbă'] },
    en: { prompt: 'What is this position of the line called?', answers: ['Horizontal','Oblique','Vertical','Curve'] },
    correct: 2,
  },
  {
    visual: (
      <svg width="120" height="100">
        <ellipse cx="60" cy="50" rx="50" ry="35" fill="#ff980022" stroke="#ff9800" strokeWidth="3" />
      </svg>
    ),
    ro: { prompt: 'O linie curbă închisă...', answers: ['Nu se termină niciodată','Are două capete drepte','Se termină unde a început','Este o dreaptă'] },
    en: { prompt: 'A closed curve...', answers: ['Never ends','Has two straight ends','Ends where it started','Is a straight line'] },
    correct: 2,
  },
  {
    visual: (
      <svg width="200" height="70">
        <polyline points="15,55 50,15 90,50 135,15 185,45" stroke="#9c27b0" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    ro: { prompt: 'O linie frântă este formată din...', answers: ['O singură curbă','O singură dreaptă','Mai multe segmente unite','Un singur punct'] },
    en: { prompt: 'A broken line is made of...', answers: ['A single curve','A single line','Multiple connected segments','A single point'] },
    correct: 2,
  },
  {
    visual: (
      <svg width="200" height="80">
        <line x1="20" y1="40" x2="180" y2="40" stroke="#2196f3" strokeWidth="3" strokeLinecap="round" />
        <polygon points="180,36 192,40 180,44" fill="#2196f3" />
        <polygon points="20,36 8,40 20,44" fill="#2196f3" />
      </svg>
    ),
    ro: { prompt: 'Cum se numește această poziție a dreptei?', answers: ['Verticală','Oblică','Frântă','Orizontală'] },
    en: { prompt: 'What is this position of the line called?', answers: ['Vertical','Oblique','Broken','Horizontal'] },
    correct: 3,
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="lesson-section-title">{children}</h3>;
}

export default function LineTypes() {
  const { lang, tr } = useLang();
  const t = tr.lineTypes;
  const [showQuiz, setShowQuiz] = useState(false);
  const questions: QuizQuestion[] = bilingualQuestions.map((q) => toQuiz(q, lang));

  if (showQuiz) return <Quiz questions={questions} onBack={() => setShowQuiz(false)} />;

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h2>{t.title}</h2>
        <button className="btn-quiz" onClick={() => setShowQuiz(true)}>✏️ Test</button>
      </div>

      <SectionTitle>{t.sLines}</SectionTitle>
      <div className="cards">
        <div className="card">
          <svg width="160" height="70">
            <line x1="10" y1="35" x2="150" y2="35" stroke="#e63946" strokeWidth="3" />
            <polygon points="150,31 162,35 150,39" fill="#e63946" />
            <polygon points="10,31 -2,35 10,39" fill="#e63946" />
          </svg>
          <h3>{t.line.name}</h3>
          <p>{t.line.desc}</p>
        </div>
        <div className="card">
          <svg width="160" height="70">
            <line x1="30" y1="35" x2="150" y2="35" stroke="#2196f3" strokeWidth="3" strokeLinecap="round" />
            <polygon points="150,31 162,35 150,39" fill="#2196f3" />
            <circle cx="30" cy="35" r="5" fill="#2196f3" />
          </svg>
          <h3>{t.ray.name}</h3>
          <p>{t.ray.desc}</p>
        </div>
        <div className="card">
          <svg width="160" height="70">
            <line x1="25" y1="35" x2="135" y2="35" stroke="#4caf50" strokeWidth="3" strokeLinecap="round" />
            <circle cx="25" cy="35" r="5" fill="#4caf50" />
            <circle cx="135" cy="35" r="5" fill="#4caf50" />
          </svg>
          <h3>{t.segment.name}</h3>
          <p>{t.segment.desc}</p>
        </div>
      </div>

      <SectionTitle>{t.sCurves}</SectionTitle>
      <div className="cards">
        <div className="card">
          <svg width="160" height="70">
            <path d="M 10 50 Q 50 5 90 40 T 155 20" stroke="#ff9800" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
          <h3>{t.openCurve.name}</h3>
          <p>{t.openCurve.desc}</p>
        </div>
        <div className="card">
          <svg width="160" height="80">
            <ellipse cx="80" cy="40" rx="60" ry="30" fill="#ff980022" stroke="#ff9800" strokeWidth="3" />
          </svg>
          <h3>{t.closedCurve.name}</h3>
          <p>{t.closedCurve.desc}</p>
        </div>
      </div>

      <SectionTitle>{t.sBroken}</SectionTitle>
      <div className="cards">
        <div className="card">
          <svg width="160" height="70">
            <polyline points="10,60 40,15 80,50 120,15 155,45" stroke="#9c27b0" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3>{t.openBroken.name}</h3>
          <p>{t.openBroken.desc}</p>
        </div>
        <div className="card">
          <svg width="160" height="80">
            <polygon points="80,10 145,50 120,75 40,75 15,50" fill="#9c27b022" stroke="#9c27b0" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <h3>{t.closedBroken.name}</h3>
          <p>{t.closedBroken.desc}</p>
        </div>
      </div>

      <SectionTitle>{t.sPositions}</SectionTitle>
      <div className="cards">
        <div className="card">
          <svg width="100" height="110">
            <line x1="50" y1="10" x2="50" y2="100" stroke="#e63946" strokeWidth="3" strokeLinecap="round" />
            <polygon points="46,10 50,-2 54,10" fill="#e63946" />
            <polygon points="46,100 50,112 54,100" fill="#e63946" />
          </svg>
          <h3>{t.vertical.name}</h3>
          <p>{t.vertical.desc}</p>
        </div>
        <div className="card">
          <svg width="160" height="70">
            <line x1="10" y1="35" x2="150" y2="35" stroke="#2196f3" strokeWidth="3" strokeLinecap="round" />
            <polygon points="150,31 162,35 150,39" fill="#2196f3" />
            <polygon points="10,31 -2,35 10,39" fill="#2196f3" />
          </svg>
          <h3>{t.horizontal.name}</h3>
          <p>{t.horizontal.desc}</p>
        </div>
        <div className="card">
          <svg width="130" height="110">
            <line x1="15" y1="95" x2="115" y2="15" stroke="#4caf50" strokeWidth="3" strokeLinecap="round" />
            <polygon points="115,15 106,27 101,21" fill="#4caf50" />
            <polygon points="15,95 29,89 24,83" fill="#4caf50" />
          </svg>
          <h3>{t.oblique.name}</h3>
          <p>{t.oblique.desc}</p>
        </div>
      </div>
    </div>
  );
}
