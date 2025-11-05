




import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Login from './components/Login';
import HomePage from './components/HomePage';
import FeaturesPage from './components/FeaturesPage';
import FeatureDetailPage from './components/FeatureDetailPage';
import CoursesPage from './components/CoursesPage';
import AboutPage from './components/AboutPage';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import './styles/App.css';

// Main App Content Component
function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    navigate('/');
  };

  const getCurrentPage = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path === '/login') return 'login';
    if (path === '/features') return 'features';
    if (path.startsWith('/feature/')) return 'feature-detail';
    if (path === '/courses') return 'courses';
    if (path === '/about') return 'about';
    if (path === '/dashboard') return 'dashboard';
    return 'home';
  };

  const navigateTo = (page) => {
    switch (page) {
      case 'home':
        navigate('/');
        break;
      case 'login':
        navigate('/login');
        break;
      case 'features':
        navigate('/features');
        break;
      case 'courses':
        navigate('/courses');
        break;
      case 'about':
        navigate('/about');
        break;
      case 'dashboard':
        navigate('/dashboard');
        break;
      default:
        navigate('/');
    }
  };

  return (
    <div className="App">
      <Header 
        isLoggedIn={isLoggedIn} 
        user={user} 
        onLogout={handleLogout}
        currentPage={getCurrentPage()}
        navigateTo={navigateTo}
      />
      
      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/" 
            element={
              <HomePage 
                onNavigateToLogin={() => navigate('/login')}
                onNavigateToCourses={() => navigate('/courses')}
                onNavigateToFeatures={() => navigate('/features')}
              />
            } 
          />
          <Route 
            path="/login" 
            element={
              <Login onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/features" 
            element={
              <FeaturesPage 
                onNavigateToLogin={() => navigate('/login')}
                onNavigateToHome={() => navigate('/')}
                onNavigateToCourses={() => navigate('/courses')}
              />
            } 
          />
          <Route 
            path="/feature/:featureName" 
            element={
              <FeatureDetailPage 
                onNavigateToHome={() => navigate('/')}
                onNavigateToLogin={() => navigate('/login')}
              />
            } 
          />
          <Route 
            path="/courses" 
            element={
              <CoursesPage 
                onNavigateToLogin={() => navigate('/login')}
                onNavigateToHome={() => navigate('/')}
              />
            } 
          />
          <Route 
            path="/about" 
            element={
              <AboutPage 
                onNavigateToLogin={() => navigate('/login')}
                onNavigateToHome={() => navigate('/')}
              />
            } 
          />
          
          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              isLoggedIn ? (
                <Dashboard user={user} />
              ) : (
                <Login onLogin={handleLogin} />
              )
            } 
          />
          
          {/* 404 Page */}
          <Route 
            path="*" 
            element={
              <div className="not-found-page">
                <div className="container">
                  <h1>404 - Page Not Found</h1>
                  <p>The page you're looking for doesn't exist.</p>
                  <button 
                    onClick={() => navigate('/')} 
                    className="btn-primary"
                  >
                    Go Back Home
                  </button>
                </div>
              </div>
            } 
          />
        </Routes>
      </main>
      
      <Footer navigateTo={navigateTo} />
    </div>
  );
}

// Main App Component with Router
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;