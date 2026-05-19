import { useState } from 'react';
import Quiz from '../quiz/Quiz';
import type { QuizQuestion } from '../quiz/Quiz';
import { useLang } from '../../contexts/LanguageContext';
import type { BilingualQuestion } from '../../i18n';
import { toQuiz } from '../../i18n';

const bilingualQuestions: BilingualQuestion[] = [
  {
    visual: (
      <svg width="110" height="110">
        <rect x="10" y="10" width="90" height="90" fill="#e6394622" stroke="#e63946" strokeWidth="3" />
        <text x="55" y="55" fontSize="13" fill="#e63946" textAnchor="middle" fontWeight="bold">L</text>
      </svg>
    ),
    ro: { prompt: 'Care este formula perimetrului unui pătrat cu latura L?', answers: ['P = L + L','P = 2 × L','P = 4 × L','P = L × L'] },
    en: { prompt: 'What is the formula for the perimeter of a square with side L?', answers: ['P = L + L','P = 2 × L','P = 4 × L','P = L × L'] },
    correct: 2,
  },
  {
    visual: (
      <svg width="170" height="100">
        <rect x="10" y="15" width="150" height="70" fill="#2196f322" stroke="#2196f3" strokeWidth="3" />
        <text x="85" y="57" fontSize="12" fill="#2196f3" textAnchor="middle">L × l</text>
      </svg>
    ),
    ro: { prompt: 'Care este formula perimetrului unui dreptunghi?', answers: ['P = L + l','P = 4 × L','P = L × l','P = 2 × (L + l)'] },
    en: { prompt: 'What is the formula for the perimeter of a rectangle?', answers: ['P = L + l','P = 4 × L','P = L × l','P = 2 × (L + l)'] },
    correct: 3,
  },
  {
    visual: (
      <svg width="130" height="130">
        <polygon points="65,10 125,65 65,120 5,65" fill="#9c27b022" stroke="#9c27b0" strokeWidth="3" />
      </svg>
    ),
    ro: { prompt: 'Cum se numește această formă?', answers: ['Pătrat','Dreptunghi','Romb','Paralelogram'] },
    en: { prompt: 'What is this shape called?', answers: ['Square','Rectangle','Rhombus','Parallelogram'] },
    correct: 2,
  },
  {
    ro: { prompt: 'Trapezul are...', answers: ['4 laturi paralele','4 laturi egale','2 laturi paralele și 2 neparalele','3 laturi'] },
    en: { prompt: 'A trapezoid has...', answers: ['4 parallel sides','4 equal sides','2 parallel and 2 non-parallel sides','3 sides'] },
    correct: 2,
  },
  {
    ro: { prompt: 'Care formă are toate laturile egale și niciun unghi drept?', answers: ['Pătrat','Dreptunghi','Romb','Trapez'] },
    en: { prompt: 'Which shape has all equal sides and no right angles?', answers: ['Square','Rectangle','Rhombus','Trapezoid'] },
    correct: 2,
  },
];

export default function Shapes() {
  const { lang, tr } = useLang();
  const t = tr.shapes;
  const [showQuiz, setShowQuiz] = useState(false);
  const questions: QuizQuestion[] = bilingualQuestions.map((q) => toQuiz(q, lang));

  if (showQuiz) return <Quiz questions={questions} onBack={() => setShowQuiz(false)} />;

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h2>{t.title}</h2>
        <button className="btn-quiz" onClick={() => setShowQuiz(true)}>✏️ Test</button>
      </div>

      <div className="definition-box">{t.def}</div>

      <div className="cards" style={{ marginTop: 24 }}>

        <div className="card" style={{ borderColor: '#9c27b088', maxWidth: 220 }}>
          <svg width="130" height="130">
            <circle cx="65" cy="65" r="52" fill="#9c27b022" stroke="#9c27b0" strokeWidth="3" />
            <line x1="65" y1="65" x2="117" y2="65" stroke="#9c27b0" strokeWidth="2" strokeDasharray="4,2" />
            <text x="91" y="58" fontSize="11" fill="#9c27b0" textAnchor="middle">{t.raza}</text>
            <circle cx="65" cy="65" r="4" fill="#9c27b0" />
          </svg>
          <h3 style={{ color: '#9c27b0' }}>{t.circle.name}</h3>
          <p>{t.circle.desc}</p>
        </div>

        <div className="card" style={{ borderColor: '#4caf5088', maxWidth: 220 }}>
          <svg width="140" height="120">
            <polygon points="70,14 132,104 8,104" fill="#4caf5022" stroke="#4caf50" strokeWidth="3" />
            <text x="9" y="118" fontSize="11" fill="#4caf50" fontWeight="bold">A</text>
            <text x="129" y="118" fontSize="11" fill="#4caf50" fontWeight="bold">B</text>
            <text x="66" y="12" fontSize="11" fill="#4caf50" fontWeight="bold">C</text>
            <text x="70" y="70" fontSize="11" fill="#4caf50" textAnchor="middle">3 {t.laturi}</text>
          </svg>
          <h3 style={{ color: '#4caf50' }}>{t.triangle.name}</h3>
          <p>{t.triangle.desc}</p>
          <div className="formula">P = AB + BC + CA</div>
        </div>

        <div className="card" style={{ borderColor: '#e6394688', maxWidth: 220 }}>
          <svg width="130" height="130">
            <rect x="15" y="15" width="100" height="100" fill="#e6394622" stroke="#e63946" strokeWidth="3" />
            <rect x="15" y="15" width="10" height="10" fill="none" stroke="#e63946" strokeWidth="1.5" />
            <rect x="105" y="15" width="10" height="10" fill="none" stroke="#e63946" strokeWidth="1.5" />
            <rect x="15" y="105" width="10" height="10" fill="none" stroke="#e63946" strokeWidth="1.5" />
            <rect x="105" y="105" width="10" height="10" fill="none" stroke="#e63946" strokeWidth="1.5" />
            <line x1="65" y1="10" x2="65" y2="22" stroke="#e63946" strokeWidth="2" />
            <line x1="65" y1="108" x2="65" y2="120" stroke="#e63946" strokeWidth="2" />
            <line x1="10" y1="65" x2="22" y2="65" stroke="#e63946" strokeWidth="2" />
            <line x1="108" y1="65" x2="120" y2="65" stroke="#e63946" strokeWidth="2" />
            <text x="65" y="72" fontSize="14" fill="#e63946" textAnchor="middle" fontWeight="bold">L</text>
            <text x="65" y="88" fontSize="10" fill="#e63946" textAnchor="middle">({t.allEqual})</text>
          </svg>
          <h3 style={{ color: '#e63946' }}>{t.square.name}</h3>
          <p>{t.square.desc}</p>
          <div className="formula">P = 4 × L</div>
        </div>

        <div className="card" style={{ borderColor: '#2196f388', maxWidth: 220 }}>
          <svg width="150" height="110">
            <rect x="12" y="18" width="126" height="74" fill="#2196f322" stroke="#2196f3" strokeWidth="3" />
            <rect x="12" y="18" width="10" height="10" fill="none" stroke="#2196f3" strokeWidth="1.5" />
            <rect x="128" y="18" width="10" height="10" fill="none" stroke="#2196f3" strokeWidth="1.5" />
            <rect x="12" y="82" width="10" height="10" fill="none" stroke="#2196f3" strokeWidth="1.5" />
            <rect x="128" y="82" width="10" height="10" fill="none" stroke="#2196f3" strokeWidth="1.5" />
            <line x1="72" y1="12" x2="72" y2="24" stroke="#2196f3" strokeWidth="2" />
            <line x1="78" y1="12" x2="78" y2="24" stroke="#2196f3" strokeWidth="2" />
            <line x1="72" y1="86" x2="72" y2="98" stroke="#2196f3" strokeWidth="2" />
            <line x1="78" y1="86" x2="78" y2="98" stroke="#2196f3" strokeWidth="2" />
            <line x1="6" y1="55" x2="18" y2="55" stroke="#2196f3" strokeWidth="2" />
            <line x1="132" y1="55" x2="144" y2="55" stroke="#2196f3" strokeWidth="2" />
            <text x="75" y="50" fontSize="12" fill="#2196f3" textAnchor="middle" fontWeight="bold">{t.length}</text>
            <text x="75" y="65" fontSize="11" fill="#2196f3" textAnchor="middle">{t.width}</text>
          </svg>
          <h3 style={{ color: '#2196f3' }}>{t.rectangle.name}</h3>
          <p>{t.rectangle.desc}</p>
          <div className="formula">P = 2 × (L + l)</div>
        </div>

        <div className="card" style={{ borderColor: '#ff572288', maxWidth: 220 }}>
          <svg width="130" height="130">
            <polygon points="65,10 120,65 65,120 10,65" fill="#ff572222" stroke="#ff5722" strokeWidth="3" />
            <line x1="94" y1="34" x2="89" y2="40" stroke="#ff5722" strokeWidth="2" />
            <line x1="94" y1="94" x2="89" y2="89" stroke="#ff5722" strokeWidth="2" />
            <line x1="36" y1="89" x2="41" y2="94" stroke="#ff5722" strokeWidth="2" />
            <line x1="36" y1="36" x2="41" y2="41" stroke="#ff5722" strokeWidth="2" />
            <text x="65" y="70" fontSize="13" fill="#ff5722" textAnchor="middle" fontWeight="bold">L</text>
            <text x="65" y="86" fontSize="10" fill="#ff5722" textAnchor="middle">({t.allEqual})</text>
          </svg>
          <h3 style={{ color: '#ff5722' }}>{t.rhombus.name}</h3>
          <p>{t.rhombus.desc}</p>
          <div className="formula">P = 4 × L</div>
        </div>

        <div className="card" style={{ borderColor: '#00968888', maxWidth: 220 }}>
          <svg width="150" height="100">
            <polygon points="28,86 62,14 132,14 98,86" fill="#00968822" stroke="#009688" strokeWidth="3" />
            <line x1="94" y1="8" x2="94" y2="20" stroke="#009688" strokeWidth="2" />
            <line x1="100" y1="8" x2="100" y2="20" stroke="#009688" strokeWidth="2" />
            <line x1="60" y1="80" x2="60" y2="92" stroke="#009688" strokeWidth="2" />
            <line x1="66" y1="80" x2="66" y2="92" stroke="#009688" strokeWidth="2" />
            <line x1="41" y1="47" x2="51" y2="55" stroke="#009688" strokeWidth="2" />
            <line x1="109" y1="47" x2="119" y2="55" stroke="#009688" strokeWidth="2" />
            <text x="80" y="58" fontSize="11" fill="#009688" textAnchor="middle">{t.sides2}</text>
          </svg>
          <h3 style={{ color: '#009688' }}>{t.parallelogram.name}</h3>
          <p>{t.parallelogram.desc}</p>
          <div className="formula">P = 2 × (L + l)</div>
        </div>

        <div className="card" style={{ borderColor: '#ff980088', maxWidth: 220 }}>
          <svg width="150" height="110">
            <polygon points="35,20 115,20 142,90 8,90" fill="#ff980022" stroke="#ff9800" strokeWidth="3" />
            <text x="75" y="38" fontSize="10" fill="#ff9800" textAnchor="middle" fontWeight="bold">{t.smallBase}</text>
            <text x="75" y="80" fontSize="10" fill="#ff9800" textAnchor="middle" fontWeight="bold">{t.bigBase}</text>
            <line x1="65" y1="14" x2="85" y2="14" stroke="#ff9800" strokeWidth="1.5" strokeDasharray="3,2" />
            <line x1="55" y1="96" x2="95" y2="96" stroke="#ff9800" strokeWidth="1.5" strokeDasharray="3,2" />
          </svg>
          <h3 style={{ color: '#ff9800' }}>{t.trapezoid.name}</h3>
          <p>{t.trapezoid.desc}</p>
          <div className="formula">P = AB + BC + CD + DA</div>
        </div>

      </div>
    </div>
  );
}
