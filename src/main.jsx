import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './NavegacaoCadastros.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>,
);
