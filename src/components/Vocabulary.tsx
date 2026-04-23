import { useState, useEffect, useMemo } from 'react';

interface VocabWord {
  word: string;
  reading: string;
  meaning: string;
  level: string;
  pos: string;
  romaji: string;
  examples: { jp: string; en: string; romaji: string }[];
}

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

function loadFavorites(): string[] {
  try { return JSON.parse(localStorage.getItem('jlpt-favorites') || '[]'); }
  catch { return []; }
}

function saveFavorites(ids: string[]) {
  localStorage.setItem('jlpt-favorites', JSON.stringify(ids));
}

function speak(text: string) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    u.rate = 0.8;
    window.speechSynthesis.speak(u);
  }
}

export default function Vocabulary() {
  const [vocab, setVocab] = useState<VocabWord[]>([]);
  const [level, setLevel] = useState('N5');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try { setVocab((await import('../data/vocab.json')).default as VocabWord[]); }
      catch { setVocab([]); }
    })();
  }, []);

  const filtered = useMemo(() => {
    let list = vocab.filter(v => v.level === level);
    if (search) {
      const q = search.toLowerCase();
      list = vocab.filter(v =>
        v.word.includes(search) ||
        v.reading.includes(search) ||
        v.meaning.toLowerCase().includes(q) ||
        v.romaji.toLowerCase().includes(q)
      );
    }
    return list;
  }, [vocab, level, search]);

  function toggleFavorite(word: string) {
    const next = favorites.includes(word) ? favorites.filter(f => f !== word) : [...favorites, word];
    setFavorites(next);
    saveFavorites(next);
  }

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
        <input type="text" placeholder="Search word, meaning, or romaji..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #2a2a5a',
            background: '#1e1e3f', color: '#e8e8f0', fontSize: 14, width: '100%', outline: 'none' }}
        />
        <span style={{ color: '#6a6a8a', fontSize: 13 }}>{filtered.length} words</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.slice(0, 50).map(v => (
          <div key={v.word + v.level} style={{ background: '#1e1e3f', borderRadius: 10, border: '1px solid #2a2a5a', overflow: 'hidden' }}>
            <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}
              onClick={() => setExpanded(expanded === v.word ? null : v.word)}>
              <button onClick={e => { e.stopPropagation(); speak(v.word); }} style={{
                width: 32, height: 32, borderRadius: '50%', border: '1px solid #2a2a5a',
                background: '#252550', color: '#e74c3c', cursor: 'pointer', fontSize: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>&#9654;</button>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 18, fontWeight: 700 }}>{v.word}</span>
                <span style={{ color: '#a0a0c0', marginLeft: 8, fontSize: 14 }}>{v.reading}</span>
              </div>
              <button onClick={e => { e.stopPropagation(); toggleFavorite(v.word); }} style={{
                background: 'none', border: 'none', fontSize: 20, cursor: 'pointer',
                color: favorites.includes(v.word) ? '#f39c12' : '#6a6a8a',
              }}>{favorites.includes(v.word) ? '\u2605' : '\u2606'}</button>
            </div>
            <div style={{ padding: '0 16px 8px', color: '#a0a0c0', fontSize: 13 }}>
              {v.meaning} <span style={{ color: '#6a6a8a' }}>({v.pos})</span>
              {(level === 'N5' || level === 'N4') && (
                <span style={{ marginLeft: 8, color: '#6a6a8a', fontStyle: 'italic' }}>[{v.romaji}]</span>
              )}
            </div>
            {expanded === v.word && (
              <div style={{ padding: '0 16px 16px', borderTop: '1px solid #2a2a5a' }}>
                {v.examples.map((ex, i) => (
                  <div key={i} style={{ marginTop: 8 }}>
                    <p style={{ margin: 0, fontSize: 14 }}>{ex.jp}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 13, color: '#a0a0c0' }}>{ex.en}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 12, color: '#6a6a8a', fontStyle: 'italic' }}>{ex.romaji}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      {filtered.length > 50 && (
        <p style={{ textAlign: 'center', color: '#6a6a8a', marginTop: 16 }}>
          Showing 50 of {filtered.length} words. Use search to narrow down.
        </p>
      )}
    </div>
  );
}
