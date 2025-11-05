import React, { useEffect, useRef } from 'react';
import '../styles/About.css';

const AboutPage = ({ onNavigateToLogin, onNavigateToHome }) => {
  const aboutRef = useRef(null);
  const teamRef = useRef(null);
  const missionRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    if (aboutRef.current) observer.observe(aboutRef.current);
    if (teamRef.current) observer.observe(teamRef.current);
    if (missionRef.current) observer.observe(missionRef.current);

    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'Chief Education Officer',
      bio: 'Former professor at Stanford University with 15+ years in educational technology.',
      image: 'team-1',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Head of Technology',
      bio: 'Software engineer and educator passionate about making learning accessible to everyone.',
      image: 'team-2',
      social: {
        linkedin: '#',
        github: '#'
      }
    },
    {
      id: 3,
      name: 'Emily Davis',
      role: 'Curriculum Director',
      bio: 'Expert in instructional design and learning methodologies with a PhD in Education.',
      image: 'team-3',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Student Success Manager',
      bio: 'Dedicated to ensuring every student achieves their learning goals and career aspirations.',
      image: 'team-4',
      social: {
        linkedin: '#',
        instagram: '#'
      }
    }
  ];

  const milestones = [
    { year: '2020', event: 'StudyHub Founded', description: 'Started with a vision to revolutionize online education' },
    { year: '2021', event: '10,000 Students', description: 'Reached our first major milestone of 10,000 active learners' },
    { year: '2022', event: 'Course Expansion', description: 'Launched 100+ new courses across multiple disciplines' },
    { year: '2023', event: 'Global Reach', description: 'Expanded to serve students in 50+ countries worldwide' },
    { year: '2024', event: 'AI Integration', description: 'Implemented AI-powered personalized learning paths' }
  ];

  return (
    <div className="about-page">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
      </div>

      {/* Back to Home Button */}
      <button 
        className="back-to-home-btn" 
        onClick={onNavigateToHome}
      >
        ← Back to Home
      </button>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              About <span className="highlight">StudyHub</span>
            </h1>
            <p className="hero-subtitle">
              Empowering learners worldwide through innovative education technology and personalized learning experiences.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">50,000+</div>
                <p>Students Empowered</p>
              </div>
              <div className="stat">
                <div className="stat-number">500+</div>
                <p>Courses Available</p>
              </div>
              <div className="stat">
                <div className="stat-number">95%</div>
                <p>Success Rate</p>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <p>Countries Reached</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section ref={aboutRef} className="story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                StudyHub was born from a simple yet powerful idea: education should be accessible, 
                engaging, and personalized for every learner. Founded in 2020 by a team of educators 
                and technologists, we set out to create a platform that breaks down barriers to quality education.
              </p>
              <p>
                What started as a small project has grown into a global learning community serving 
                thousands of students across the world. Our commitment to innovation and student 
                success drives everything we do.
              </p>
              <div className="story-highlights">
                <div className="highlight-item">
                  <div className="highlight-icon">🎯</div>
                  <div className="highlight-content">
                    <h4>Mission Driven</h4>
                    <p>Making quality education accessible to everyone</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <div className="highlight-icon">🚀</div>
                  <div className="highlight-content">
                    <h4>Innovation Focused</h4>
                    <p>Leveraging technology to enhance learning experiences</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <div className="highlight-icon">❤️</div>
                  <div className="highlight-content">
                    <h4>Student First</h4>
                    <p>Every decision is made with our learners in mind</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="story-visual">
              <div className="floating-elements">
                <div className="floating-element el-1">📚</div>
                <div className="floating-element el-2">🎓</div>
                <div className="floating-element el-3">🌟</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section ref={missionRef} className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To democratize education by providing accessible, high-quality learning experiences 
                that empower individuals to achieve their personal and professional goals, regardless 
                of their background or location.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">🔭</div>
              <h3>Our Vision</h3>
              <p>
                To create a world where anyone, anywhere can transform their life through education, 
                building a global community of lifelong learners who drive positive change in their 
                communities and beyond.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">💎</div>
              <h3>Our Values</h3>
              <ul className="values-list">
                <li>Accessibility & Inclusivity</li>
                <li>Innovation & Excellence</li>
                <li>Student Success First</li>
                <li>Continuous Improvement</li>
                <li>Community & Collaboration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3 className="timeline-event">{milestone.event}</h3>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Team Section
      <section ref={teamRef} className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            Passionate educators, innovators, and visionaries working together to transform education
          </p>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-card">
                <div className={`team-image ${member.image}`}>
                  <div className="team-overlay">
                    <div className="social-links">
                      <a href={member.social.linkedin} className="social-link">in</a>
                      {member.social.twitter && <a href={member.social.twitter} className="social-link">𝕏</a>}
                      {member.social.github && <a href={member.social.github} className="social-link">⚫</a>}
                      {member.social.instagram && <a href={member.social.instagram} className="social-link">📷</a>}
                    </div>
                  </div>
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Learning Community</h2>
            <p>Be part of the revolution in education and start your learning journey today</p>
            <button className="btn-primary large" onClick={onNavigateToLogin}>
              Start Learning Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;