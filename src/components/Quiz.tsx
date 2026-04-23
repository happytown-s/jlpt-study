import { useState, useEffect, useCallback } from 'react';

interface Question {
  level: string;
  section: string;
  question: string;
  options: { text: string; correct: boolean }[];
  explanation: string;
}

interface Stats {
  total: number;
  correct: number;
  byLevel: Record<string, { total: number; correct: number }>;
  bySection: Record<string, { total: number; correct: number }>;
}

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
const SECTIONS = ['Vocabulary', 'Grammar', 'Reading'];
const MODES = ['Drill', 'Exam', 'Review'];

function loadWrongIds(): string[] {
  try { return JSON.parse(localStorage.getItem('jlpt-quiz-wrong') || '[]'); }
  catch { return []; }
}

function saveWrongIds(ids: string[]) {
  localStorage.setItem('jlpt-quiz-wrong', JSON.stringify(ids));
}

function loadStats(): Stats {
  try {
    return JSON.parse(localStorage.getItem('jlpt-quiz-stats') || JSON.stringify({
      total: 0, correct: 0, byLevel: {}, bySection: {}
    }));
  } catch {
    return { total: 0, correct: 0, byLevel: {}, bySection: {} };
  }
}

function saveStats(s: Stats) {
  localStorage.setItem('jlpt-quiz-stats', JSON.stringify(s));
}

export default function Quiz() {
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [level, setLevel] = useState('N5');
  const [section, setSection] = useState('Vocabulary');
  const [mode, setMode] = useState('Drill');
  const [shuffle, setShuffle] = useState(true);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [finished, setFinished] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [wrongIds, setWrongIds] = useState<string[]>(loadWrongIds);

  useEffect(() => {
    (async () => {
      try {
        const data = (await import('../data/jlpt-exam.json')).default as Question[];
        setAllQuestions(data);
      } catch { setAllQuestions([]); }
    })();
  }, []);

  const getFiltered = useCallback(() => {
    let qs = allQuestions.filter(q => q.level === level && q.section === section);
    if (mode === 'Review') {
      qs = allQuestions.filter(q => wrongIds.includes(String(allQuestions.indexOf(q))));
    }
    if (shuffle) qs = [...qs].sort(() => Math.random() - 0.5);
    if (mode === 'Exam') qs = qs.slice(0, 25);
    return qs;
  }, [allQuestions, level, section, mode, shuffle, wrongIds]);

  function startQuiz() {
    const qs = getFiltered();
    if (qs.length === 0) return;
    setQuestions(qs);
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setShowExplanation(false);
    setFinished(false);
    setStarted(true);
  }

  function handleSelect(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    const q = questions[current];
    const isCorrect = q.options[idx].correct;
    const stats = loadStats();
    stats.total++;
    if (isCorrect) {
      stats.correct++;
      setScore(s => s + 1);
    } else {
      const qIdx = String(allQuestions.indexOf(q));
      if (!wrongIds.includes(qIdx)) {
        const newWrong = [...wrongIds, qIdx];
        setWrongIds(newWrong);
        saveWrongIds(newWrong);
      }
    }
    if (!stats.byLevel[q.level]) stats.byLevel[q.level] = { total: 0, correct: 0 };
    stats.byLevel[q.level].total++;
    if (isCorrect) stats.byLevel[q.level].correct++;
    if (!stats.bySection[q.section]) stats.bySection[q.section] = { total: 0, correct: 0 };
    stats.bySection[q.section].total++;
    if (isCorrect) stats.bySection[q.section].correct++;
    saveStats(stats);
  }

  function nextQuestion() {
    if (current + 1 >= questions.length) { setFinished(true); }
    else { setCurrent(c => c + 1); setSelected(null); setShowExplanation(false); }
  }

  function resetQuiz() { setStarted(false); setFinished(false); }

  const q = questions[current];

  if (!started) {
    return (
      <div>
        <h2 style={{ marginBottom: 16, color: '#e8e8f0' }}>Quiz Settings</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ display: 'block', color: '#a0a0c0', marginBottom: 6 }}>Level</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {LEVELS.map(l => (
                <button key={l} onClick={() => setLevel(l)} style={{
                  padding: '8px 16px', borderRadius: 6, border: '1px solid #2a2a5a',
                  background: level === l ? '#e74c3c' : '#1e1e3f', color: '#e8e8f0',
                  cursor: 'pointer', fontWeight: level === l ? 700 : 400,
                }}>{l}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ display: 'block', color: '#a0a0c0', marginBottom: 6 }}>Section</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {SECTIONS.map(s => (
                <button key={s} onClick={() => setSection(s)} style={{
                  padding: '8px 16px', borderRadius: 6, border: '1px solid #2a2a5a',
                  background: section === s ? '#e74c3c' : '#1e1e3f', color: '#e8e8f0',
                  cursor: 'pointer', fontWeight: section === s ? 700 : 400,
                }}>{s}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ display: 'block', color: '#a0a0c0', marginBottom: 6 }}>Mode</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {MODES.map(m => (
                <button key={m} onClick={() => setMode(m)} style={{
                  padding: '8px 16px', borderRadius: 6, border: '1px solid #2a2a5a',
                  background: mode === m ? '#e74c3c' : '#1e1e3f', color: '#e8e8f0',
                  cursor: 'pointer', fontWeight: mode === m ? 700 : 400,
                }}>{m}</button>
              ))}
            </div>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#a0a0c0', cursor: 'pointer' }}>
            <input type="checkbox" checked={shuffle} onChange={e => setShuffle(e.target.checked)} />
            Shuffle questions
          </label>
          <button onClick={startQuiz} style={{
            padding: '12px 24px', borderRadius: 8, border: 'none',
            background: '#e74c3c', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer',
          }}>Start Quiz</button>
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: 16 }}>Quiz Complete!</h2>
        <div style={{
          width: 120, height: 120, borderRadius: '50%', margin: '0 auto 16px',
          background: pct >= 80 ? '#2ecc71' : pct >= 60 ? '#f39c12' : '#e74c3c',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 700,
        }}>{pct}%</div>
        <p style={{ color: '#a0a0c0' }}>{score} / {questions.length} correct</p>
        <button onClick={resetQuiz} style={{
          marginTop: 16, padding: '10px 24px', borderRadius: 6, border: '1px solid #2a2a5a',
          background: '#1e1e3f', color: '#e8e8f0', cursor: 'pointer',
        }}>Back to Settings</button>
      </div>
    );
  }

  if (!q) return null;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ color: '#a0a0c0', fontSize: 14 }}>{current + 1} / {questions.length}</span>
        <span style={{ color: '#e74c3c', fontWeight: 700 }}>{q.level} - {q.section}</span>
        <span style={{ color: '#a0a0c0', fontSize: 14 }}>Score: {score}</span>
      </div>
      <div style={{ background: '#2a2a5a', borderRadius: 6, height: 4, marginBottom: 16 }}>
        <div style={{ background: '#e74c3c', borderRadius: 6, height: 4, width: `${((current + 1) / questions.length) * 100}%`, transition: 'width 0.3s' }} />
      </div>
      <div style={{ background: '#1e1e3f', borderRadius: 12, padding: 20, border: '1px solid #2a2a5a', marginBottom: 16 }}>
        <p style={{ fontSize: 18, lineHeight: 1.6, margin: 0 }}>{q.question}</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {q.options.map((opt, idx) => {
          let bg = '#1e1e3f';
          let border = '#2a2a5a';
          if (selected !== null) {
            if (opt.correct) { bg = '#1a3a2a'; border = '#2ecc71'; }
            else if (idx === selected) { bg = '#3a1a1a'; border = '#e74c3c'; }
          }
          return (
            <button key={idx} onClick={() => handleSelect(idx)} disabled={selected !== null}
              style={{
                padding: '12px 16px', borderRadius: 8, border: `2px solid ${border}`,
                background: bg, color: '#e8e8f0', fontSize: 15, textAlign: 'left',
                cursor: selected !== null ? 'default' : 'pointer',
                transition: 'all 0.2s', opacity: selected !== null && !opt.correct && idx !== selected ? 0.5 : 1,
              }}>{opt.text}</button>
          );
        })}
      </div>
      {showExplanation && (
        <div style={{
          marginTop: 16, padding: 16, borderRadius: 8,
          background: selected !== null && q.options[selected].correct ? '#1a2a1a' : '#2a1a1a',
          border: `1px solid ${selected !== null && q.options[selected].correct ? '#2ecc71' : '#e74c3c'}`,
        }}>
          <p style={{ color: '#a0a0c0', margin: '0 0 4px' }}>Explanation:</p>
          <p style={{ color: '#e8e8f0', margin: 0 }}>{q.explanation}</p>
        </div>
      )}
      {showExplanation && (
        <button onClick={nextQuestion} style={{
          marginTop: 16, padding: '10px 24px', borderRadius: 6, border: 'none',
          background: '#e74c3c', color: '#fff', cursor: 'pointer', width: '100%',
        }}>{current + 1 >= questions.length ? 'See Results' : 'Next Question'}</button>
      )}
    </div>
  );
}
