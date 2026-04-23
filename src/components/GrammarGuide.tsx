import { useState, useMemo, useEffect } from 'react';

interface GrammarPoint {
  pattern: string;
  meaning: string;
  level: string;
  formation: string;
  example: string;
  exampleEn: string;
  contrast: string;
}

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

function loadProgress(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem('jlpt-grammar-progress') || '{}'); }
  catch { return {}; }
}

function saveProgress(p: Record<string, boolean>) {
  localStorage.setItem('jlpt-grammar-progress', JSON.stringify(p));
}

export default function GrammarGuide() {
  const [grammar, setGrammar] = useState<GrammarPoint[]>([]);
  const [level, setLevel] = useState('N5');
  const [search, setSearch] = useState('');
  const [progress, setProgress] = useState<Record<string, boolean>>(loadProgress);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try { setGrammar((await import('../data/grammar.json')).default as GrammarPoint[]); }
      catch { setGrammar([]); }
    })();
  }, []);

  const filtered = useMemo(() => {
    let list = grammar.filter(g => g.level === level);
    if (search) {
      const q = search.toLowerCase();
      list = grammar.filter(g =>
        g.pattern.includes(search) ||
        g.meaning.toLowerCase().includes(q) ||
        g.example.includes(search)
      );
    }
    return list;
  }, [grammar, level, search]);

  function toggleStudied(pattern: string) {
    const next = { ...progress };
    next[pattern] = !next[pattern];
    setProgress(next);
    saveProgress(next);
  }

  const studiedCount = filtered.filter(g => progress[g.pattern]).length;

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {LEVELS.map(l => (
            <button key={l} onClick={() => setLevel(l)} style={{
              padding: '6px 14px', borderRadius: 6, border: '1px solid #2a2a5a',
              background: level === l ? '#e74c3c' : '#1e1e3f', color: '#e8e8f0',
              cursor: 'pointer', fontSize: 13, fontWeight: level === l ? 700 : 400,
            }}>{l}</button>
          ))}
        </div>
        <input type="text" placeholder="Search pattern or meaning..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #2a2a5a',
            background: '#1e1e3f', color: '#e8e8f0', fontSize: 14, width: '100%', outline: 'none' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#6a6a8a', fontSize: 13 }}>{filtered.length} points</span>
          <span style={{ color: '#2ecc71', fontSize: 13 }}>{studiedCount} studied</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.map(g => (
          <div key={g.pattern + g.level} style={{
            background: '#1e1e3f', borderRadius: 10, border: '1px solid #2a2a5a',
            overflow: 'hidden', opacity: progress[g.pattern] ? 0.8 : 1,
          }}>
            <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}
              onClick={() => setExpanded(expanded === g.pattern ? null : g.pattern)}>
              <button onClick={e => { e.stopPropagation(); toggleStudied(g.pattern); }} style={{
                width: 28, height: 28, borderRadius: 4, border: '1px solid #2a2a5a',
                background: progress[g.pattern] ? '#2ecc71' : '#252550', cursor: 'pointer',
                color: '#fff', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{progress[g.pattern] ? '\u2713' : ''}</button>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 16, fontWeight: 700 }}>{g.pattern}</span>
              </div>
              <span style={{ color: '#e74c3c', fontSize: 12, fontWeight: 600 }}>{g.level}</span>
            </div>
            <div style={{ padding: '0 16px 8px 56px', color: '#a0a0c0', fontSize: 13 }}>
              {g.meaning}
            </div>
            {expanded === g.pattern && (
              <div style={{ padding: '0 16px 16px', borderTop: '1px solid #2a2a5a' }}>
                <div style={{ marginTop: 12 }}>
                  <p style={{ color: '#6a6a8a', fontSize: 12, margin: '0 0 4px', textTransform: 'uppercase' }}>Formation</p>
                  <p style={{ color: '#e8e8f0', fontSize: 14, margin: 0 }}>{g.formation}</p>
                </div>
                <div style={{ marginTop: 12 }}>
                  <p style={{ color: '#6a6a8a', fontSize: 12, margin: '0 0 4px', textTransform: 'uppercase' }}>Example</p>
                  <p style={{ color: '#e8e8f0', fontSize: 14, margin: 0 }}>{g.example}</p>
                  <p style={{ color: '#a0a0c0', fontSize: 13, margin: '4px 0 0', fontStyle: 'italic' }}>{g.exampleEn}</p>
                </div>
                {g.contrast && (
                  <div style={{ marginTop: 12 }}>
                    <p style={{ color: '#6a6a8a', fontSize: 12, margin: '0 0 4px', textTransform: 'uppercase' }}>Compare with</p>
                    <p style={{ color: '#f39c12', fontSize: 13, margin: 0 }}>{g.contrast}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
