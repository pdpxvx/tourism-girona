import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">🌉 Girona Tourism</h1>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#activities">Activities</a>
          <a href="#gallery">Gallery</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;

