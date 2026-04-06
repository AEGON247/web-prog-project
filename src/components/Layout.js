import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children, currentUser, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/" className="brand-link" onClick={closeMenu}>VIT Vellore</Link>
        </div>
        
        <button 
          className={`hamburger-btn ${isMenuOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <div className="hamburger-bar"></div>
          <div className="hamburger-bar"></div>
          <div className="hamburger-bar"></div>
        </button>
      </nav>

      <div className={`side-nav-container ${isMenuOpen ? 'open' : ''}`}>
        <div className="nav-layer nav-layer-1"></div>
        <div className="nav-layer nav-layer-2"></div>
        <div className="nav-layer nav-layer-3">
          <div className="nav-menu-content">
            <Link to="/" className="nav-menu-link" onClick={closeMenu}>Home</Link>
            {currentUser && (
              <>
                <Link to="/records" className="nav-menu-link" onClick={closeMenu}>Records</Link>
                <Link to="/profile" className="nav-menu-link" onClick={closeMenu}>Profile</Link>
              </>
            )}
            {!currentUser && <Link to="/login" className="nav-menu-link" onClick={closeMenu}>Login</Link>}
            
            {currentUser && (
              <div className="nav-menu-footer">
                <span className="navbar-welcome">Logged in as: {currentUser}</span>
                <button className="nav-menu-logout" onClick={() => { onLogout(); closeMenu(); }}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="app-content-area">
        {children}
      </div>

      <footer className="app-footer">
        <p>&copy; 2026 - Made by Sachin (24BAI0333)</p>
      </footer>
    </div>
  );
};

export default Layout;
