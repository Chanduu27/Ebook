import React, { useState, useEffect } from 'react';
import './FeaturesPage.css';

const FeaturesPage = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const features = [
    {
      id: 1,
      title: "Interactive Flashcards",
      description: "Create smart flashcards with spaced repetition algorithm to maximize memory retention and learning efficiency",
      icon: "📚",
      color: "#4f46e5",
      gradient: "linear-gradient(135deg, #4f46e5, #7c3aed)",
      stats: "95% better retention",
      benefits: ["Spaced Repetition", "Smart Algorithms", "Memory Optimization"]
    },
    {
      id: 2,
      title: "Progress Tracking",
      description: "Monitor your learning journey with detailed analytics, performance insights, and achievement badges",
      icon: "📊",
      color: "#059669",
      gradient: "linear-gradient(135deg, #059669, #10b981)",
      stats: "2.5x faster progress",
      benefits: ["Real-time Analytics", "Performance Insights", "Achievement System"]
    },
    {
      id: 3,
      title: "Collaborative Study Groups",
      description: "Study with peers in real-time with shared whiteboards, group chats, and synchronized study sessions",
      icon: "👥",
      color: "#dc2626",
      gradient: "linear-gradient(135deg, #dc2626, #ef4444)",
      stats: "50k+ active groups",
      benefits: ["Real-time Collaboration", "Shared Whiteboards", "Group Study Sessions"]
    },
    {
      id: 4,
      title: "Video Lectures",
      description: "Access high-quality video content with interactive transcripts, speed control, and note-taking features",
      icon: "🎬",
      color: "#7c3aed",
      gradient: "linear-gradient(135deg, #7c3aed, #a855f7)",
      stats: "10k+ videos",
      benefits: ["HD Quality", "Interactive Transcripts", "Speed Control"]
    },
    {
      id: 5,
      title: "AI Quiz Maker",
      description: "Generate custom quizzes automatically from your study materials with adaptive difficulty levels",
      icon: "🤖",
      color: "#ea580c",
      gradient: "linear-gradient(135deg, #ea580c, #f97316)",
      stats: "AI-powered questions",
      benefits: ["Auto-generation", "Adaptive Difficulty", "Instant Feedback"]
    },
    {
      id: 6,
      title: "Smart Notes",
      description: "Organize your study materials with intelligent tagging, search, and cross-referencing capabilities",
      icon: "📝",
      color: "#0369a1",
      gradient: "linear-gradient(135deg, #0369a1, #0ea5e9)",
      stats: "Smart Organization",
      benefits: ["Intelligent Tagging", "Quick Search", "Cross-referencing"]
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    // Auto-rotate active feature
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="features-page">
      {/* Enhanced Animated Background */}
      <div className="enhanced-background">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
        <div className="bg-shape shape-4"></div>
        <div className="bg-glow glow-1"></div>
        <div className="bg-glow glow-2"></div>
      </div>

    {/* Enhanced Hero Section */}
<section className="enhanced-hero">
  <div className="hero-container">
    <div className={`hero-content ${isVisible ? 'slide-up' : ''}`}>
      <h1 className="hero-title">
        Transform Your Learning Experience
        <span className="gradient-text"> </span>
      </h1>
    </div>

    {/* Enhanced Stats - Moved outside hero-content */}
    <div className="enhanced-stats">
      <div className="stat-item">
        <div className="stat-icon">🎯</div>
        <div className="stat-content">
          <div className="stat-number">50K+</div>
          <div className="stat-label">Active Learners</div>
        </div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">⭐</div>
        <div className="stat-content">
          <div className="stat-number">95%</div>
          <div className="stat-label">Success Rate</div>
        </div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">🚀</div>
        <div className="stat-content">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Support</div>
        </div>
      </div>
    </div>
  </div>

          {/* Hero Visual */}
          <div className={`hero-visual ${isVisible ? 'slide-in' : ''}`}>
            <div className="visual-container">
              <div className="main-feature-preview">
                <div className="preview-card">
                  <div className="preview-header">
                    <div className="preview-icon">{features[activeFeature].icon}</div>
                    <div className="preview-badge">Active</div>
                  </div>
                  <h4>{features[activeFeature].title}</h4>
                  <p>{features[activeFeature].description}</p>
                  <div className="preview-benefits">
                    {features[activeFeature].benefits.map((benefit, index) => (
                      <span key={index} className="benefit-tag">✓ {benefit}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* Enhanced Features Grid */}
      <section className="enhanced-features-section">
        <div className="section-header">
          <h2>Powerful Learning Tools</h2>
          <p>Explore our comprehensive suite of features designed to make learning effective and enjoyable</p>
        </div>

        <div className="enhanced-features-grid">
          {features.map((feature, index) => (
            <EnhancedFeatureCard 
              key={feature.id}
              feature={feature}
              index={index}
              isActive={activeFeature === index}
              onHover={() => setActiveFeature(index)}
            />
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Learners Say</h2>
            <p>Join thousands of successful students who transformed their learning journey</p>
          </div>
          <div className="testimonials-grid">
            <TestimonialCard 
              name="Sarah Chen"
              role="Medical Student"
              text="The flashcard system helped me memorize complex medical terms effortlessly. My retention improved dramatically!"
              rating={5}
            />
            <TestimonialCard 
              name="Marcus Rodriguez"
              role="Programming Bootcamp"
              text="Collaborative study groups made learning to code so much easier. The real-time coding sessions are incredible!"
              rating={5}
            />
            <TestimonialCard 
              name="Emily Watson"
              role="Language Learner"
              text="The AI quiz generator creates perfect practice tests based on my weak areas. It's like having a personal tutor!"
              rating={4}
            />
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="enhanced-cta">
        <div className="cta-container">
          <div className="cta-content">
            <h2>Start Your Learning Journey Today</h2>
            <p>Join our community of successful learners and unlock your full potential</p>
            <div className="cta-features">
              <div className="cta-feature">✓ 7-day free trial</div>
              <div className="cta-feature">✓ No credit card required</div>
              <div className="cta-feature">✓ Cancel anytime</div>
            </div>
            <div className="cta-buttons">
              <button className="cta-btn primary">
                <span>Start Free Trial</span>
                <div className="btn-sparkle">✨</div>
              </button>
              <button className="cta-btn secondary">
                <span>Watch Demo</span>
                <div className="btn-play">▶</div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const EnhancedFeatureCard = ({ feature, index, isActive, onHover }) => {
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCardVisible(true);
    }, index * 150);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div 
      className={`enhanced-feature-card ${cardVisible ? 'visible' : ''} ${isActive ? 'active' : ''}`}
      onMouseEnter={onHover}
      style={{ 
        '--accent-color': feature.color,
        '--gradient': feature.gradient,
        animationDelay: `${index * 0.1}s`
      }}
    >
      <div className="card-inner">
        <div className="feature-header">
          <div 
            className="feature-icon-container"
            style={{ background: feature.gradient }}
          >
            <span className="feature-icon">{feature.icon}</span>
            <div className="icon-glow"></div>
          </div>
          <div className="feature-stats-badge">{feature.stats}</div>
        </div>
        
        <div className="feature-content">
          <h3 className="feature-title">{feature.title}</h3>
          <p className="feature-description">{feature.description}</p>
          
          <div className="feature-benefits">
            {feature.benefits.map((benefit, idx) => (
              <div key={idx} className="benefit-item">
                <span className="benefit-check">✓</span>
                {benefit}
              </div>
            ))}
          </div>
        </div>
        
        <div className="feature-actions">
          <button className="feature-action-btn primary">
            <span>Try Feature</span>
            <div className="btn-wave"></div>
          </button>
          <button className="feature-action-btn secondary">
            <span>Learn More</span>
            <span className="action-arrow">→</span>
          </button>
        </div>

        {/* Visual Effects */}
        <div className="feature-glow-effect"></div>
        <div className="feature-sparkles">
          <div className="sparkle"></div>
          <div className="sparkle"></div>
          <div className="sparkle"></div>
        </div>
      </div>
    </div>
  );
};

const TestimonialCard = ({ name, role, text, rating }) => {
  return (
    <div className="testimonial-card">
      <div className="testimonial-content">
        <div className="testimonial-text">"{text}"</div>
        <div className="testimonial-rating">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>⭐</span>
          ))}
        </div>
        <div className="testimonial-author">
          <div className="author-avatar">{name.charAt(0)}</div>
          <div className="author-info">
            <div className="author-name">{name}</div>
            <div className="author-role">{role}</div>
          </div>
        </div>
      </div>
      <div className="testimonial-quote">”</div>
    </div>
  );
};

export default FeaturesPage;









