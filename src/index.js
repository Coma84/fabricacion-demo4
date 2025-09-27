import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import OrderBoard from './components/OrderBoard';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <OrderBoard />
  </React.StrictMode>
);
