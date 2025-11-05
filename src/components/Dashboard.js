// import React, { useState, useEffect, useRef } from 'react';
// import './Home.css';

// const Home = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const [activeFeature, setActiveFeature] = useState(0);
//   const statsRef = useRef(null);

//   useEffect(() => {
//     setIsVisible(true);
    
//     const featureInterval = setInterval(() => {
//       setActiveFeature((prev) => (prev + 1) % 4);
//     }, 3000);

//     return () => clearInterval(featureInterval);
//   }, []);

//   return (
//     <div className="home">
//       {/* Hero Section */}
//       <section id="home" className="hero-section">
//         <div className="hero-background">
//           <div className="floating-shapes">
//             <div className="shape shape-1"></div>
//             <div className="shape shape-2"></div>
//             <div className="shape shape-3"></div>
//           </div>
//         </div>
        
//         <div className="hero-content">
//           <div className={`hero-text ${isVisible ? 'slide-in-left' : ''}`}>
//             <h1 className="hero-title">
//               <span className="gradient-text">Learn Without</span>
//               <br />
//               <span className="typing-animation">Limits</span>
//             </h1>
//             <p className="hero-description">
//               Join 50,000+ students from around the world mastering new skills with 
//               our interactive courses, expert instructors, and cutting-edge learning platform.
//             </p>
//             <div className="hero-buttons">
//               <button className="btn-primary">
//                 <span>Start Learning Free</span>
//                 <div className="btn-hover-effect"></div>
//               </button>
//               <button className="btn-secondary">
//                 <span>View Courses</span>
//               </button>
//             </div>
//             <div className="hero-stats">
//               <div className="stat-item">
//                 <h3>50K+</h3>
//                 <p>Students</p>
//               </div>
//               <div className="stat-item">
//                 <h3>200+</h3>
//                 <p>Courses</p>
//               </div>
//               <div className="stat-item">
//                 <h3>95%</h3>
//                 <p>Success Rate</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="features-section">
//         <div className="container">
//           <div className="section-header">
//             <h2>Why Choose EduLearn?</h2>
//             <p>Discover what makes our platform the best choice for your learning journey</p>
//           </div>
          
//           <div className="features-grid">
//             <FeatureCard 
//               icon="🚀"
//               title="Interactive Learning"
//               description="Engage with interactive content, quizzes, and hands-on projects"
//               isActive={activeFeature === 0}
//               delay="0"
//             />
//             <FeatureCard 
//               icon="📱"
//               title="Learn Anywhere"
//               description="Access your courses on any device, anytime with our mobile app"
//               isActive={activeFeature === 1}
//               delay="0.1"
//             />
//             <FeatureCard 
//               icon="🎓"
//               title="Certified Courses"
//               description="Get industry-recognized certificates upon course completion"
//               isActive={activeFeature === 2}
//               delay="0.2"
//             />
//             <FeatureCard 
//               icon="👥"
//               title="Community Support"
//               description="Join a global community of learners and experts"
//               isActive={activeFeature === 3}
//               delay="0.3"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Animated Stats Section */}
//       <section className="stats-section" ref={statsRef}>
//         <div className="container">
//           <div className="stats-grid">
//             <AnimatedStat number={50000} suffix="+" text="Happy Students" />
//             <AnimatedStat number={200} suffix="+" text="Expert Instructors" />
//             <AnimatedStat number={1000} suffix="+" text="Courses Available" />
//             <AnimatedStat number={95} suffix="%" text="Success Rate" />
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="cta-section">
//         <div className="container">
//           <div className="cta-content">
//             <h2>Ready to Start Your Learning Journey?</h2>
//             <p>Join thousands of students transforming their careers with our courses</p>
//             <button className="cta-btn">
//               <span>Get Started Today</span>
//               <div className="cta-glow"></div>
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// const FeatureCard = ({ icon, title, description, isActive, delay }) => {
//   const [cardVisible, setCardVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setCardVisible(true);
//     }, parseFloat(delay) * 1000);

//     return () => clearTimeout(timer);
//   }, [delay]);

//   return (
//     <div 
//       className={`feature-card ${cardVisible ? 'fade-in-up' : ''} ${isActive ? 'active' : ''}`}
//       style={{ animationDelay: delay + 's' }}
//     >
//       <div className="feature-icon-wrapper">
//         <div className="feature-icon">{icon}</div>
//         <div className="icon-glow"></div>
//       </div>
//       <h3>{title}</h3>
//       <p>{description}</p>
//       <div className="card-hover-effect"></div>
//     </div>
//   );
// };

// const AnimatedStat = ({ number, suffix, text }) => {
//   const [count, setCount] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);
//   const elementRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//         }
//       },
//       { threshold: 0.3 }
//     );

//     if (elementRef.current) {
//       observer.observe(elementRef.current);
//     }

//     return () => {
//       if (elementRef.current) {
//         observer.unobserve(elementRef.current);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     if (isVisible) {
//       const duration = 2000;
//       const steps = 60;
//       const increment = number / steps;
//       let current = 0;

//       const timer = setInterval(() => {
//         current += increment;
//         if (current >= number) {
//           setCount(number);
//           clearInterval(timer);
//         } else {
//           setCount(Math.floor(current));
//         }
//       }, duration / steps);

//       return () => clearInterval(timer);
//     }
//   }, [isVisible, number]);

//   return (
//     <div ref={elementRef} className="animated-stat">
//       <h3>
//         {count}
//         <span>{suffix}</span>
//       </h3>
//       <p>{text}</p>
//       <div className="stat-glow"></div>
//     </div>
//   );
// };

// export default Home;





import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = ({ onNavigateToLogin, onNavigateToCourses }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const statsRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
    
    const featureInterval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 3000);

    return () => clearInterval(featureInterval);
  }, []);

  const handleFeatureClick = (feature) => {
    navigate(`/feature/${feature}`);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-background">
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className={`hero-text ${isVisible ? 'slide-in-left' : ''}`}>
            <h1 className="hero-title">
              <span className="gradient-text">Learn Without</span>
              <br />
              <span className="typing-animation">Limits</span>
            </h1>
            <p className="hero-description">
              Join 50,000+ students from around the world mastering new skills with 
              our interactive courses, expert instructors, and cutting-edge learning platform.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={onNavigateToLogin}>
                <span>Start Learning Free</span>
                <div className="btn-hover-effect"></div>
              </button>
              <button className="btn-secondary" onClick={onNavigateToCourses}>
                <span>View Courses</span>
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <h3>50K+</h3>
                <p>Students</p>
              </div>
              <div className="stat-item">
                <h3>200+</h3>
                <p>Courses</p>
              </div>
              <div className="stat-item">
                <h3>95%</h3>
                <p>Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose EduLearn?</h2>
            <p>Discover what makes our platform the best choice for your learning journey</p>
          </div>
          
          <div className="features-grid">
            <FeatureCard 
              icon="🚀"
              title="Interactive Learning"
              description="Engage with interactive content, quizzes, and hands-on projects"
              isActive={activeFeature === 0}
              delay="0"
              onClick={() => handleFeatureClick('interactive-learning')}
            />
            <FeatureCard 
              icon="📱"
              title="Learn Anywhere"
              description="Access your courses on any device, anytime with our mobile app"
              isActive={activeFeature === 1}
              delay="0.1"
              onClick={() => handleFeatureClick('learn-anywhere')}
            />
            <FeatureCard 
              icon="🎓"
              title="Certified Courses"
              description="Get industry-recognized certificates upon course completion"
              isActive={activeFeature === 2}
              delay="0.2"
              onClick={() => handleFeatureClick('certified-courses')}
            />
            <FeatureCard 
              icon="👥"
              title="Community Support"
              description="Join a global community of learners and experts"
              isActive={activeFeature === 3}
              delay="0.3"
              onClick={() => handleFeatureClick('community-support')}
            />
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            <AnimatedStat number={50000} suffix="+" text="Happy Students" />
            <AnimatedStat number={200} suffix="+" text="Expert Instructors" />
            <AnimatedStat number={1000} suffix="+" text="Courses Available" />
            <AnimatedStat number={95} suffix="%" text="Success Rate" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Learning Journey?</h2>
            <p>Join thousands of students transforming their careers with our courses</p>
            <button className="cta-btn" onClick={onNavigateToLogin}>
              <span>Get Started Today</span>
              <div className="cta-glow"></div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, isActive, delay, onClick }) => {
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCardVisible(true);
    }, parseFloat(delay) * 1000);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div 
      className={`feature-card ${cardVisible ? 'fade-in-up' : ''} ${isActive ? 'active' : ''}`}
      style={{ animationDelay: delay + 's' }}
      onClick={onClick}
    >
      <div className="feature-icon-wrapper">
        <div className="feature-icon">{icon}</div>
        <div className="icon-glow"></div>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card-hover-effect"></div>
      <div className="click-indicator">Click to learn more →</div>
    </div>
  );
};

const AnimatedStat = ({ number, suffix, text }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = number / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
          setCount(number);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, number]);

  return (
    <div ref={elementRef} className="animated-stat">
      <h3>
        {count}
        <span>{suffix}</span>
      </h3>
      <p>{text}</p>
      <div className="stat-glow"></div>
    </div>
  );
};

export default Home;