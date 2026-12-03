import {StrictMode, Suspense, lazy} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// /privacy and /terms are plain document pages: render them instead of the map app.
const LegalPage = lazy(() => import('./LegalPage.tsx'));
const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
const legalPage = path === '/privacy' ? 'privacy' : path === '/terms' ? 'terms' : null;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {legalPage ? (
      <Suspense fallback={null}>
        <LegalPage page={legalPage} />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
