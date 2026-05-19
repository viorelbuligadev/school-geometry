import { useState } from 'react';
import { useLang } from '../../contexts/LanguageContext';

export type QuizQuestion = {
  prompt: string;
  visual?: React.ReactNode;
  answers: string[];
  correct: number;
};

type Props = {
  questions: QuizQuestion[];
  onBack: () => void;
};

export default function Quiz({ questions, onBack }: Props) {
  const { tr } = useLang();
  const q = tr.quiz;

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const qn = questions[current];

  function handleAnswer(i: number) {
    if (selected !== null) return;
    setSelected(i);
    if (i === qn.correct) setScore((s) => s + 1);
  }

  function handleNext() {
    if (current + 1 >= questions.length) {
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }

  function handleRestart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const emoji = pct === 100 ? '🏆' : pct >= 60 ? '⭐' : '💪';
    return (
      <div className="quiz-done">
        <div className="quiz-emoji">{emoji}</div>
        <h3>{q.done}</h3>
        <p>{q.score(score, questions.length)}</p>
        <div className="quiz-actions">
          <button onClick={handleRestart}>{q.tryAgain}</button>
          <button onClick={onBack} className="secondary">{q.backToLesson}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz">
      <div className="quiz-header">
        <span>{q.questionOf(current + 1, questions.length)}</span>
        <button onClick={onBack} className="quiz-back">{q.back}</button>
      </div>
      <div className="quiz-progress">
        <div
          className="quiz-progress-fill"
          style={{ width: `${(current / questions.length) * 100}%` }}
        />
      </div>
      {qn.visual && <div className="quiz-visual">{qn.visual}</div>}
      <p className="quiz-prompt">{qn.prompt}</p>
      <div className="quiz-answers">
        {qn.answers.map((a, i) => {
          let cls = 'quiz-answer';
          if (selected !== null) {
            if (i === qn.correct) cls += ' correct';
            else if (i === selected) cls += ' wrong';
          }
          return (
            <button key={i} className={cls} onClick={() => handleAnswer(i)}>{a}</button>
          );
        })}
      </div>
      {selected !== null && (
        <div className="quiz-feedback">
          <span>
            {selected === qn.correct ? q.correct : q.wrong(qn.answers[qn.correct])}
          </span>
          <button onClick={handleNext} className="quiz-next">
            {current + 1 < questions.length ? q.next : q.seeResult}
          </button>
        </div>
      )}
    </div>
  );
}
