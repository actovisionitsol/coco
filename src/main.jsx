// Example of index.js or main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import EnneagramApp from './EnneagramApp.jsx';
// Import your global CSS file, which should include Tailwind's directives
import './index.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <EnneagramApp />
  </React.StrictMode>,
);