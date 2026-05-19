import { useState } from 'react';
import './styles/global.css';
import { LanguageProvider, useLang } from './contexts/LanguageContext';
import LineTypes from './components/lines/LineTypes';
import LinePositions from './components/lines/LinePositions';
import Angles from './components/angles/Angles';
import Shapes from './components/shapes/Shapes';
import Symmetry from './components/symmetry/Symmetry';
import Bodies from './components/bodies/Bodies';

type Section = 'linii' | 'pozitii' | 'unghiuri' | 'forme' | 'simetrie' | 'corpuri';

function AppInner() {
  const { lang, setLang, tr } = useLang();
  const [active, setActive] = useState<Section>('linii');

  const nav: { id: Section; label: string }[] = [
    { id: 'linii',    label: tr.nav.linii },
    { id: 'pozitii',  label: tr.nav.pozitii },
    { id: 'unghiuri', label: tr.nav.unghiuri },
    { id: 'forme',    label: tr.nav.forme },
    { id: 'simetrie', label: tr.nav.simetrie },
    { id: 'corpuri',  label: tr.nav.corpuri },
  ];

  return (
    <div className="app">
      <div className="app-header">
        <h1 className="title">{tr.app.title}</h1>
        <div className="lang-toggle">
          <button
            className={`lang-btn ${lang === 'ro' ? 'active' : ''}`}
            onClick={() => setLang('ro')}
          >RO</button>
          <button
            className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
            onClick={() => setLang('en')}
          >EN</button>
        </div>
      </div>
      <p className="subtitle">{tr.app.subtitle}</p>
      <nav>
        {nav.map((n) => (
          <button
            key={n.id}
            className={active === n.id ? 'active' : ''}
            onClick={() => setActive(n.id)}
          >
            {n.label}
          </button>
        ))}
      </nav>
      {active === 'linii'    && <LineTypes />}
      {active === 'pozitii'  && <LinePositions />}
      {active === 'unghiuri' && <Angles />}
      {active === 'forme'    && <Shapes />}
      {active === 'simetrie' && <Symmetry />}
      {active === 'corpuri'  && <Bodies />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}
