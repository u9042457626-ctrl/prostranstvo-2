import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRasstavanie from './AppRasstavanie.tsx';
import { ThankYou } from './ThankYou.tsx';
import './index.css';

const isThankYouPage = window.location.pathname.replace(/\/+$/, '') === '/thank-you';

// Fresh navigations must always start at the top; hash links are handled after render.
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}
if (!window.location.hash) {
  window.scrollTo(0, 0);
}

type YandexMetrika = (counterId: number, method: string, ...args: unknown[]) => void;

const trackYandexRoute = (() => {
  let lastUrl = window.location.href;
  return () => {
    const currentUrl = window.location.href;
    if (currentUrl === lastUrl) return;
    lastUrl = currentUrl;
    const ym = (window as Window & { ym?: YandexMetrika }).ym;
    ym?.(114891582, 'hit', currentUrl);
  };
})();

window.addEventListener('popstate', trackYandexRoute);

(['pushState', 'replaceState'] as const).forEach((method) => {
  const originalMethod = window.history[method];
  window.history[method] = ((...args: Parameters<History[typeof method]>) => {
    originalMethod.apply(window.history, args);
    trackYandexRoute();
  }) as History[typeof method];
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isThankYouPage ? <ThankYou /> : <AppRasstavanie />}
  </StrictMode>
);
