import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRasstavanie from './AppRasstavanie.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRasstavanie />
  </StrictMode>
);
