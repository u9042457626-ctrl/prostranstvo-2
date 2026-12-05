import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRasstavanie from './AppRasstavanie.tsx';
import { ThankYou } from './ThankYou.tsx';
import './index.css';

const isThankYouPage = window.location.pathname.replace(/\/+$/, '') === '/thank-you';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isThankYouPage ? <ThankYou /> : <AppRasstavanie />}
  </StrictMode>
);
