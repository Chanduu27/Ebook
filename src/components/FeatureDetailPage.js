import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './FeatureDetail.css';

const FeatureDetailPage = () => {
  const { featureName } = useParams();
  const navigate = useNavigate();

  const featureData = {
    'interactive-learning': {
      title: 'Interactive Learning',
      icon: '🚀',
      description: 'Engage with interactive content, quizzes, and hands-on projects',
      detailedContent: `
        <h3>Transform Your Learning Experience</h3>
        <p>Our interactive learning platform takes education beyond traditional methods. Engage with dynamic content that adapts to your learning style and pace.</p>
        
        <h4>Key Features:</h4>
        <ul>
          <li><strong>Interactive Video Lessons:</strong> Pause, rewind, and interact with video content</li>
          <li><strong>Real-time Quizzes:</strong> Test your knowledge as you learn</li>
          <li><strong>Hands-on Projects:</strong> Apply what you've learned in practical scenarios</li>
          <li><strong>Gamified Learning:</strong> Earn points and badges for completed activities</li>
          <li><strong>Progress Tracking:</strong> Monitor your learning journey with detailed analytics</li>
        </ul>

        <h4>How It Works:</h4>
        <p>Our interactive platform uses cutting-edge technology to create an immersive learning environment. From coding exercises that run in real-time to virtual labs for science courses, every aspect is designed to enhance your understanding and retention.</p>

        <div class="feature-stats">
          <div class="stat">
            <h4>85%</h4>
            <p>Better Retention</p>
          </div>
          <div class="stat">
            <h4>2.5x</h4>
            <p>More Engagement</p>
          </div>
          <div class="stat">
            <h4>94%</h4>
            <p>Completion Rate</p>
          </div>
        </div>
      `
    },
    'learn-anywhere': {
      title: 'Learn Anywhere',
      icon: '📱',
      description: 'Access your courses on any device, anytime with our mobile app',
      detailedContent: `
        <h3>Education Without Boundaries</h3>
        <p>Your learning journey shouldn't be limited by location or device. Access all your courses seamlessly across multiple platforms.</p>
        
        <h4>Platform Availability:</h4>
        <ul>
          <li><strong>Web Platform:</strong> Full-featured learning experience on desktop</li>
          <li><strong>Mobile App:</strong> iOS and Android apps for learning on the go</li>
          <li><strong>Tablet Optimized:</strong> Perfect experience on iPad and Android tablets</li>
          <li><strong>Offline Mode:</strong> Download courses and learn without internet</li>
          <li><strong>Sync Progress:</strong> Seamlessly switch between devices</li>
        </ul>

        <h4>Mobile App Features:</h4>
        <p>Our mobile app is specifically designed for learning on the move. Enjoy bite-sized lessons, push notifications for due dates, and the ability to learn during your commute, breaks, or whenever you have spare time.</p>

        <div class="platform-features">
          <div class="platform">
            <h5>📱 Mobile App</h5>
            <ul>
              <li>Push notifications</li>
              <li>Offline downloads</li>
              <li>Touch-optimized interface</li>
            </ul>
          </div>
          <div class="platform">
            <h5>💻 Web Platform</h5>
            <ul>
              <li>Full screen videos</li>
              <li>Multiple windows</li>
              <li>Keyboard shortcuts</li>
            </ul>
          </div>
          <div class="platform">
            <h5>📊 Sync Everywhere</h5>
            <ul>
              <li>Real-time progress sync</li>
              <li>Bookmark across devices</li>
              <li>Universal search</li>
            </ul>
          </div>
        </div>
      `
    },
    'certified-courses': {
      title: 'Certified Courses',
      icon: '🎓',
      description: 'Get industry-recognized certificates upon course completion',
      detailedContent: `
        <h3>Validate Your Skills with Credible Certificates</h3>
        <p>Earn certificates that are recognized by employers and industry leaders worldwide. Showcase your achievements and advance your career.</p>
        
        <h4>Certificate Benefits:</h4>
        <ul>
          <li><strong>Industry Recognition:</strong> Certificates valued by top companies</li>
          <li><strong>Career Advancement:</strong> Use certificates to boost your resume</li>
          <li><strong>Skill Verification:</strong> Prove your expertise to employers</li>
          <li><strong>Digital & Printable:</strong> Share certificates online or in print</li>
          <li><strong>Verification System:</strong> Employers can verify certificate authenticity</li>
        </ul>

        <h4>Our Certification Process:</h4>
        <p>Each certificate is earned through rigorous assessment and demonstrates mastery of the course material. Our verification system allows employers to confirm the authenticity of your achievements.</p>

        <div class="certificate-features">
          <div class="cert-feature">
            <h5>🔐 Secure Verification</h5>
            <p>Unique certificate IDs with online verification</p>
          </div>
          <div class="cert-feature">
            <h5>🌐 Share Anywhere</h5>
            <p>Share on LinkedIn, resumes, and portfolios</p>
          </div>
          <div class="cert-feature">
            <h5>📈 Career Impact</h5>
            <p>85% of learners report career benefits</p>
          </div>
        </div>

        <h4>Partner Companies:</h4>
        <p>Our certificates are recognized by leading companies including Google, Microsoft, Amazon, and many Fortune 500 companies.</p>
      `
    },
    'community-support': {
      title: 'Community Support',
      icon: '👥',
      description: 'Join a global community of learners and experts',
      detailedContent: `
        <h3>Learn Together, Grow Together</h3>
        <p>Join a vibrant community of millions of learners worldwide. Get support, share knowledge, and collaborate on projects.</p>
        
        <h4>Community Features:</h4>
        <ul>
          <li><strong>Discussion Forums:</strong> Ask questions and share insights</li>
          <li><strong>Study Groups:</strong> Collaborate with fellow learners</li>
          <li><strong>Expert Q&A:</strong> Get answers from industry experts</li>
          <li><strong>Peer Reviews:</strong> Receive feedback on your projects</li>
          <li><strong>Networking Events:</strong> Connect with learners globally</li>
        </ul>

        <h4>Our Global Community:</h4>
        <p>With learners from over 190 countries, our community represents diverse perspectives and experiences. Learn from others, share your journey, and build valuable connections.</p>

        <div class="community-stats">
          <div class="stat">
            <h4>2M+</h4>
            <p>Active Learners</p>
          </div>
          <div class="stat">
            <h4>190+</h4>
            <p>Countries</p>
          </div>
          <div class="stat">
            <h4>50K+</h4>
            <p>Discussions Monthly</p>
          </div>
        </div>

        <h4>Community Success Stories:</h4>
        <p>Our learners have formed study groups that turned into startup companies, found mentors who guided their careers, and built professional networks that opened new opportunities.</p>

        <div class="testimonial">
          <p>"The community support helped me transition from marketing to data science. I found study partners and even got referred to my current job!"</p>
          <span>- Sarah Chen, Data Scientist</span>
        </div>
      `
    }
  };

  const feature = featureData[featureName];

  if (!feature) {
    return (
      <div className="feature-detail-page">
        <div className="container">
          <h1>Feature Not Found</h1>
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="feature-detail-page">
      <div className="feature-hero">
        <div className="container">
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to Home
          </button>
          <div className="feature-header">
            <div className="feature-icon-large">{feature.icon}</div>
            <h1>{feature.title}</h1>
            <p className="feature-subtitle">{feature.description}</p>
          </div>
        </div>
      </div>

      <div className="feature-content">
        <div className="container">
          <div 
            className="detailed-content"
            dangerouslySetInnerHTML={{ __html: feature.detailedContent }}
          />
          
          <div className="feature-cta">
            <h3>Ready to Experience {feature.title}?</h3>
            <p>Join thousands of learners who are already benefiting from this feature</p>
            <button className="cta-btn">Start Learning Today</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureDetailPage;