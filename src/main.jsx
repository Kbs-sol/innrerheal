import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const container = document.getElementById('root');
const application = <React.StrictMode><App/></React.StrictMode>;

if (container?.dataset.prerendered === 'true') {
  hydrateRoot(container, application);
} else if (container) {
  createRoot(container).render(application);
}
