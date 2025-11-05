import React, { useState } from 'react';
import '../styles/Header.css';

const Header = ({ isLoggedIn, user, onLogout, currentPage, navigateTo }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavigation = (page) => {
    navigateTo(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-content">
        {/* Logo Section */}
        <div 
          className="logo" 
          onClick={() => handleNavigation('home')} 
          style={{ cursor: 'pointer' }}
        >
          <div className="logo-container">
            <span className="logo-icon">🎓</span>
            <div className="logo-text">
              <h1 className="logo-title">StudyHub</h1>
              <span className="logo-tagline">Learn • Grow • Succeed</span>
            </div>
          </div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="nav desktop-nav">
          <button 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavigation('home')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${currentPage === 'features' ? 'active' : ''}`}
            onClick={() => handleNavigation('features')}
          >
            Features
          </button>
          <button 
            className={`nav-link ${currentPage === 'courses' ? 'active' : ''}`}
            onClick={() => handleNavigation('courses')}
          >
            Courses
          </button>
          <button 
            className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
            onClick={() => handleNavigation('about')}
          >
            About
          </button>

          {/* Right side of nav */}
          {isLoggedIn ? (
            <div className="user-info">
              {/* <span className="welcome-text">Hi, {user?.name}</span> */}
              <button onClick={onLogout} className="logout-btn">Logout</button>
            </div>
          ) : (
            <button 
              className="login-btn-nav"
              onClick={() => handleNavigation('login')}
            >
              Login
            </button>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${isMobileMenuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger-line ${isMobileMenuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger-line ${isMobileMenuOpen ? 'active' : ''}`}></span>
        </button>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
          <button 
            className={`mobile-nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavigation('home')}
          >
            Home
          </button>
          <button 
            className={`mobile-nav-link ${currentPage === 'features' ? 'active' : ''}`}
            onClick={() => handleNavigation('features')}
          >
            Features
          </button>
          <button 
            className={`mobile-nav-link ${currentPage === 'courses' ? 'active' : ''}`}
            onClick={() => handleNavigation('courses')}
          >
            Courses
          </button>
          <button 
            className={`mobile-nav-link ${currentPage === 'about' ? 'active' : ''}`}
            onClick={() => handleNavigation('about')}
          >
            About
          </button>

          {isLoggedIn ? (
            <>
              <span className="welcome-text-mobile">Hi, {user?.name}</span>
              <button 
                className="mobile-nav-link logout-btn-mobile"
                onClick={onLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <button 
              className="mobile-login-btn"
              onClick={() => handleNavigation('login')}
            >
              Login
            </button>
          )}
        </nav>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="mobile-menu-overlay"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}
      </div>
    </header>
  );
};

export default Header;
