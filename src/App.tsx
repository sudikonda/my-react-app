import React, { Suspense, lazy, useDeferredValue, useId, useMemo, useState, useTransition } from 'react';
import './styles.css';
import ErrorBoundary from './ErrorBoundary';

const LazyFeature = lazy(() => import('./LazyFeature'));

const features = [
  'Automatic batching for better performance',
  'startTransition lets low-priority updates wait',
  'Suspense and lazy loading for smoother loading states',
  'useDeferredValue keeps typing responsive',
  'useId for stable unique IDs and accessibility hints',
];

const fruits = [
  'Apple',
  'Orange',
  'Banana',
  'Grape',
  'Blueberry',
  'Mango',
  'Kiwi',
  'Strawberry',
  'Pineapple',
];

const App: React.FC = () => {
  const [search, setSearch] = useState('');
  const [showDemo, setShowDemo] = useState(false);
  const [isPending, startTransition] = useTransition();
  const deferredSearch = useDeferredValue(search);
  const searchInputId = useId();

  const filteredFruits = useMemo(
    () =>
      fruits.filter(item =>
        item.toLowerCase().includes(deferredSearch.toLowerCase().trim()),
      ),
    [deferredSearch],
  );

  const toggleDemo = () => {
    startTransition(() => {
      setShowDemo(current => !current);
    });
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">React latest features</p>
            <h1>Modern React Experience</h1>
            <p className="intro">
              Explore Suspense, lazy loading, transitions, deferred updates, and hooks in a friendly dashboard.
            </p>
          </div>

          <div className="hero-actions">
            <button className="button" onClick={toggleDemo}>
              {showDemo ? 'Hide demo panel' : 'Show demo panel'}
            </button>
            {isPending ? <span className="status">Updating…</span> : null}
          </div>
        </div>
      </header>

      <main className="container">
        <section className="panel">
          <div className="section-header">
            <h2>Search with useDeferredValue</h2>
            <span className="badge">Responsive UI</span>
          </div>
          <p>
            Type in the search field and React keeps the input responsive while deferring the list update.
          </p>

          <label htmlFor={searchInputId} className="label">
            Search fruits
          </label>
          <input
            id={searchInputId}
            className="input"
            placeholder="Type to filter ..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <div className="search-summary">
            <strong>Showing {filteredFruits.length}</strong> matching items for
            <span className="query"> "{deferredSearch || '...'}"</span>
          </div>

          <ul className="search-list">
            {filteredFruits.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="panel grid">
          <div className="feature-list">
            <h2>React 18-style features</h2>
            <ul>
              {features.map(feature => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="lazy-panel">
            <h2>Suspense + lazy loading</h2>
            <p>
              The panel below is loaded on demand using <strong>React.lazy</strong> and displayed with
              <strong> Suspense</strong>.
            </p>

            <ErrorBoundary>
              <div className="lazy-wrapper" style={{ display: showDemo ? '' : 'none' }}>
                <Suspense fallback={<div className="loading">Loading demo content…</div>}>
                  <LazyFeature />
                </Suspense>
              </div>
              {!showDemo && <p className="hint">Click the button above to reveal it.</p>}
            </ErrorBoundary>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
