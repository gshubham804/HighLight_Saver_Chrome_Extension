import React from 'react';
import { createRoot } from 'react-dom/client';
import Highlighter from './Highlighter';
import styles from '../index.css?inline';

const init = () => {
  const host = document.createElement('div');
  host.id = 'highlight-saver-host';
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: 'open' });
  
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  shadow.appendChild(styleSheet);

  const root = createRoot(shadow);
  root.render(
    <React.StrictMode>
      <Highlighter />
    </React.StrictMode>
  );
};

init();
