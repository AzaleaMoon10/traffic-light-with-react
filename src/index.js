import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/styles.css';
import Home from './js/components/Traffic-lights.jsx';
import TrafficLight from './js/components/Traffic-lights.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <TrafficLight />
  </React.StrictMode>
);
