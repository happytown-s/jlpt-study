import { useState, useEffect } from 'react';

interface TabProps {
  active: string;
  onChange: (tab: string) => void;
}

function TabBar({ active, onChange }: TabProps) {
  const tabs = [
    { id: 'quiz', label: 'Quiz' },
    { id: 'vocab', label: 'Vocabulary' },
    { id: 'grammar', label: 'Grammar' },
    { id: 'progress', label: 'Progress' },
  ];
  return (
    <nav style={{ display: 'flex', borderBottom: '1px solid #2a2a5a', background: '#1a1a3e' }}>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            flex: 1,
            padding: '12px 8px',
            border: 'none',
            background: active === t.id ? '#e74c3c' : 'transparent',
            color: active === t.id ? '#fff' : '#a0a0c0',
            fontSize: '14px',
            fontWeight: active === t.id ? 700 : 400,
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}

export default function App() {
  const [tab, setTab] = useState('quiz');
  const [Quiz, setQuiz] = useState<React.ComponentType | null>(null);
  const [Vocabulary, setVocabulary] = useState<React.ComponentType | null>(null);
  const [GrammarGuide, setGrammarGuide] = useState<React.ComponentType | null>(null);
  const [Progress, setProgress] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    import('./components/Quiz').then(m => setQuiz(() => m.default));
    import('./components/Vocabulary').then(m => setVocabulary(() => m.default));
    import('./components/GrammarGuide').then(m => setGrammarGuide(() => m.default));
    import('./components/Progress').then(m => setProgress(() => m.default));
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        padding: '16px 20px',
        background: '#1a1a3e',
        borderBottom: '1px solid #2a2a5a',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <span style={{ fontSize: '24px' }}>JLPT</span>
        <span style={{ color: '#e74c3c', fontWeight: 700 }}>Study</span>
      </header>
      <TabBar active={tab} onChange={setTab} />
      <main style={{ flex: 1, padding: '16px', maxWidth: '800px', width: '100%', margin: '0 auto' }}>
        {tab === 'quiz' && Quiz && <Quiz />}
        {tab === 'quiz' && !Quiz && <LoadingSpinner />}
        {tab === 'vocab' && Vocabulary && <Vocabulary />}
        {tab === 'vocab' && !Vocabulary && <LoadingSpinner />}
        {tab === 'grammar' && GrammarGuide && <GrammarGuide />}
        {tab === 'grammar' && !GrammarGuide && <LoadingSpinner />}
        {tab === 'progress' && Progress && <Progress />}
        {tab === 'progress' && !Progress && <LoadingSpinner />}
      </main>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
      <div style={{
        width: 40, height: 40, border: '3px solid #2a2a5a',
        borderTopColor: '#e74c3c', borderRadius: '50%',
        animation: 'spin 1s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
