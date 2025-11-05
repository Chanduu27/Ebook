import React, { useState, useEffect, useRef } from 'react';
import '../styles/Footer.css';

const Footer = ({ navigateTo }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const footerRef = useRef(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      const elements = footerRef.current.querySelectorAll('.footer-section, .footer-bottom');
      elements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
      {/* Animated Background Elements */}
      <div className="footer-bg-elements">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
      </div>

      <div className="footer-content">
        {/* Brand Section */}
        <div className="footer-section">
          <div className="brand-wrapper">
            <div className="brand-logo">
              <span className="logo-icon">🎓</span>
              <h3 className="brand-name">StudyHub</h3>
            </div>
            <p className="brand-tagline">
              Empowering learners worldwide with quality education resources.
            </p>
            {/* Social icons removed from here */}
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="section-title">Quick Links</h4>
          <ul className="footer-links">
            <li>
              <button 
                className="footer-link"
                onClick={() => navigateTo('courses')}
              >
                <span className="link-icon">📚</span>
                Courses
                <span className="link-arrow">→</span>
              </button>
            </li>
            <li>
              <button 
                className="footer-link"
                onClick={() => navigateTo('features')}
              >
                <span className="link-icon">⚡</span>
                Features
                <span className="link-arrow">→</span>
              </button>
            </li>
            <li>
              <button 
                className="footer-link"
                onClick={() => navigateTo('about')}
              >
                <span className="link-icon">👥</span>
                About
                <span className="link-arrow">→</span>
              </button>
            </li>
            <li>
              <button 
                className="footer-link"
                onClick={() => navigateTo('contact')}
              >
                <span className="link-icon">📞</span>
                Contact
                <span className="link-arrow">→</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Connect Links */}
        <div className="footer-section">
          <h4 className="section-title">Connect</h4>
          <ul className="footer-links">
            <li>
              <a href="https://twitter.com" className="footer-link">
                <span className="link-icon">🐦</span>
                Twitter
                <span className="link-arrow">↗</span>
              </a>
            </li>
            <li>
              <a href="https://facebook.com" className="footer-link">
                <span className="link-icon">📘</span>
                Facebook
                <span className="link-arrow">↗</span>
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" className="footer-link">
                <span className="link-icon">💼</span>
                LinkedIn
                <span className="link-arrow">↗</span>
              </a>
            </li>
            <li>
              <a href="https://instagram.com" className="footer-link">
                <span className="link-icon">📷</span>
                Instagram
                <span className="link-arrow">↗</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-section">
          <h4 className="section-title">Newsletter</h4>
          <p className="newsletter-desc">Subscribe to get updates on new courses</p>
          
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="input-group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="newsletter-input"
              />
              <button 
                type="submit" 
                className={`subscribe-btn ${isSubscribed ? 'subscribed' : ''}`}
                disabled={isSubscribed}
              >
                {isSubscribed ? (
                  <>
                    <span className="check-icon">✓</span>
                    Subscribed!
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </div>
          </form>

          {isSubscribed && (
            <div className="success-message">
              🎉 Thank you for subscribing! Welcome to StudyHub.
            </div>
          )}
          
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2024 StudyHub. All rights reserved.</p>
          <div className="footer-legal">
            <a href="/privacy" className="legal-link">Privacy Policy</a>
            <a href="/terms" className="legal-link">Terms of Service</a>
            <a href="/cookies" className="legal-link">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;