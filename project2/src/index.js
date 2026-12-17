import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// createRoot connects React to the public/index.html element with id="root".
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // StrictMode is a development helper that checks for unsafe render side effects.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);