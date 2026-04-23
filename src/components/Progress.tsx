import { useState, useEffect } from 'react';

interface Stats {
  total: number;
  correct: number;
  byLevel: Record<string, { total: number; correct: number }>;
  bySection: Record<string, { total: number; correct: number }>;
}

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
const SECTIONS = ['Vocabulary', 'Grammar', 'Reading'];

function loadStats(): Stats {
  try {
    return JSON.parse(localStorage.getItem('jlpt-quiz-stats') || JSON.stringify({
      total: 0, correct: 0, byLevel: {}, bySection: {}
    }));
  } catch {
    return { total: 0, correct: 0, byLevel: {}, bySection: {} };
  }
}

function loadWrongCount(): number {
  try { return (JSON.parse(localStorage.getItem('jlpt-quiz-wrong') || '[]') as string[]).length; }
  catch { return 0; }
}

function AccuracyRing({ pct, size = 80, label }: { pct: number; size?: number; label: string }) {
  const radius = (size - 8) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (pct / 100) * circ;
  const color = pct >= 80 ? '#2ecc71' : pct >= 60 ? '#f39c12' : '#e74c3c';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#2a2a5a" strokeWidth={6} />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={6}
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`} />
        <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central"
          fill="#e8e8f0" fontSize={size * 0.22} fontWeight={700}>{Math.round(pct)}%</text>
      </svg>
      <span style={{ color: '#a0a0c0', fontSize: 12 }}>{label}</span>
    </div>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div style={{ background: '#1e1e3f', borderRadius: 10, border: '1px solid #2a2a5a', padding: 16, textAlign: 'center' }}>
      <p style={{ color: '#6a6a8a', fontSize: 12, margin: '0 0 4px', textTransform: 'uppercase' }}>{label}</p>
      <p style={{ color: '#e8e8f0', fontSize: 28, fontWeight: 700, margin: 0 }}>{value}</p>
      {sub && <p style={{ color: '#6a6a8a', fontSize: 12, margin: '4px 0 0' }}>{sub}</p>}
    </div>
  );
}

export default function Progress() {
  const [stats, setStats] = useState<Stats>(loadStats);
  const [vocabStudied, setVocabStudied] = useState(0);
  const [vocabTotal, setVocabTotal] = useState(0);
  const [grammarStudied, setGrammarStudied] = useState(0);
  const [grammarTotal, setGrammarTotal] = useState(0);
  const [vocabByLevel, setVocabByLevel] = useState<Record<string, number>>({});
  const [wrongCount, setWrongCount] = useState(loadWrongCount);
  const [tab, setTab] = useState<'overview' | 'levels' | 'sections'>('overview');

  function refreshData() {
    setStats(loadStats());
    setWrongCount(loadWrongCount());
    (async () => {
      try {
        const vocab = (await import('../data/vocab.json')).default as { level: string }[];
        const favs = JSON.parse(localStorage.getItem('jlpt-favorites') || '[]') as string[];
        const bl: Record<string, number> = {};
        vocab.forEach(v => { bl[v.level] = (bl[v.level] || 0) + 1; });
        setVocabStudied(favs.length);
        setVocabTotal(vocab.length);
        setVocabByLevel(bl);
      } catch { /* ignore */ }
      try {
        const grammar = (await import('../data/grammar.json')).default as { level: string; pattern: string }[];
        const prog = JSON.parse(localStorage.getItem('jlpt-grammar-progress') || '{}') as Record<string, boolean>;
        setGrammarStudied(Object.values(prog).filter(Boolean).length);
        setGrammarTotal(grammar.length);
      } catch { /* ignore */ }
    })();
  }

  useEffect(() => { refreshData(); }, []);
  useEffect(() => {
    const handler = () => refreshData();
    window.addEventListener('focus', handler);
    return () => window.removeEventListener('focus', handler);
  }, []);

  const overallPct = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {(['overview', 'levels', 'sections'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '6px 14px', borderRadius: 6, border: '1px solid #2a2a5a',
            background: tab === t ? '#e74c3c' : '#1e1e3f', color: '#e8e8f0',
            cursor: 'pointer', fontSize: 13, fontWeight: tab === t ? 700 : 400,
            textTransform: 'capitalize',
          }}>{t}</button>
        ))}
      </div>

      {tab === 'overview' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <AccuracyRing pct={overallPct} size={120} label="Overall Accuracy" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            <StatCard label="Questions" value={stats.total} />
            <StatCard label="Correct" value={stats.correct} />
            <StatCard label="Favorites" value={vocabStudied} sub={`of ${vocabTotal} words`} />
            <StatCard label="Grammar" value={grammarStudied} sub={`of ${grammarTotal} points`} />
            <StatCard label="Wrong Answers" value={wrongCount} sub="to review" />
            <StatCard label="Study Streak" value="--" sub="keep it up!" />
          </div>
        </div>
      )}

      {tab === 'levels' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {LEVELS.map(l => {
            const ls = stats.byLevel[l] || { total: 0, correct: 0 };
            const pct = ls.total > 0 ? (ls.correct / ls.total) * 100 : 0;
            return (
              <div key={l} style={{ background: '#1e1e3f', borderRadius: 10, border: '1px solid #2a2a5a', padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
                <AccuracyRing pct={pct} size={60} label={l} />
                <div style={{ flex: 1 }}>
                  <p style={{ color: '#e8e8f0', fontWeight: 700, margin: '0 0 4px' }}>{l}</p>
                  <p style={{ color: '#a0a0c0', fontSize: 13, margin: 0 }}>{ls.correct} / {ls.total} correct</p>
                  <p style={{ color: '#6a6a8a', fontSize: 12, margin: '2px 0 0' }}>{vocabByLevel[l] || 0} words available</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'sections' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {SECTIONS.map(s => {
            const ss = stats.bySection[s] || { total: 0, correct: 0 };
            const pct = ss.total > 0 ? (ss.correct / ss.total) * 100 : 0;
            return (
              <div key={s} style={{ background: '#1e1e3f', borderRadius: 10, border: '1px solid #2a2a5a', padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
                <AccuracyRing pct={pct} size={60} label={s} />
                <div style={{ flex: 1 }}>
                  <p style={{ color: '#e8e8f0', fontWeight: 700, margin: '0 0 4px' }}>{s}</p>
                  <p style={{ color: '#a0a0c0', fontSize: 13, margin: 0 }}>{ss.correct} / {ss.total} correct</p>
                  <div style={{ marginTop: 6, background: '#2a2a5a', borderRadius: 3, height: 4 }}>
                    <div style={{ background: pct >= 80 ? '#2ecc71' : pct >= 60 ? '#f39c12' : '#e74c3c',
                      borderRadius: 3, height: 4, width: `${pct}%`, transition: 'width 0.3s' }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <button onClick={() => {
        if (confirm('Clear all progress data?')) {
          localStorage.removeItem('jlpt-quiz-stats');
          localStorage.removeItem('jlpt-quiz-wrong');
          localStorage.removeItem('jlpt-favorites');
          localStorage.removeItem('jlpt-grammar-progress');
          refreshData();
        }
      }} style={{
        marginTop: 24, padding: '10px 20px', borderRadius: 6, border: '1px solid #e74c3c',
        background: 'transparent', color: '#e74c3c', cursor: 'pointer', width: '100%',
      }}>Reset All Progress</button>
    </div>
  );
}
