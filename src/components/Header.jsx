import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div>
          <h1 className="header-title">
            <span className="blockchain-icon">⛓️</span>
            Blockchain Explorer
          </h1>
          <p className="header-subtitle">Real-time blockchain visualization and interaction</p>
        </div>
      </div>
    </header>
  );
}