import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages are prerendered at build time (vite.config.ts), so React takes over the existing HTML.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

// Once the page is idle, fetch the other pages' code in the background, so tapping
// Products, Blog or Tools opens them at once instead of waiting for a download.
// Skipped when the visitor has "data saver" on.
const conn = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection;
if (!conn?.saveData) {
  const warm = () => {
    for (const load of [
      () => import('./components/Products'),
      () => import('./components/Blog'),
      () => import('./components/Tools'),
      () => import('./components/ToolPage'),
      () => import('./components/ProductPage'),
      () => import('./components/InfoPage'),
      () => import('./components/BlogPost'),
    ]) load().catch(() => {});
  };
  const idle = (cb: () => void) =>
    'requestIdleCallback' in window ? window.requestIdleCallback(cb, {timeout: 4000}) : setTimeout(cb, 2500);
  if (document.readyState === 'complete') idle(warm);
  else window.addEventListener('load', () => idle(warm), {once: true});
}
