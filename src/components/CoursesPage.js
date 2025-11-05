// import React, { useEffect, useRef, useState } from 'react';
// import '../styles/Courses.css';

// const CoursesPage = ({ onNavigateToPayment, onNavigateToLogin }) => {
//   const coursesRef = useRef(null);
//   const [activeFilter, setActiveFilter] = useState('All Courses');
//   const [filteredCourses, setFilteredCourses] = useState([]);

//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.1,
//       rootMargin: '0px 0px -50px 0px'
//     };

//     const observerCallback = (entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add('animate-in');
//         }
//       });
//     };

//     const observer = new IntersectionObserver(observerCallback, observerOptions);
//     if (coursesRef.current) observer.observe(coursesRef.current);

//     return () => observer.disconnect();
//   }, []);

//   const courses = [
//     {
//       id: 1,
//       title: 'Mathematics Fundamentals',
//       description: 'Master basic to advanced mathematical concepts including algebra, calculus, and statistics.',
//       duration: '48 hours',
//       level: 'Beginner to Advanced',
//       instructor: 'Dr. Sarah Johnson',
//       rating: 4.8,
//       students: 2500,
//       image: 'math',
//       features: ['Video Lectures', 'Practice Problems', 'Quizzes', 'Certificate'],
//       price: '$99.99',
//       category: 'Mathematics'
//     },
//     {
//       id: 2,
//       title: 'Python Programming',
//       description: 'Learn Python from scratch. Build real-world applications and master data structures.',
//       duration: '60 hours',
//       level: 'Beginner',
//       instructor: 'Prof. Mike Chen',
//       rating: 4.9,
//       students: 3800,
//       image: 'python',
//       features: ['Coding Exercises', 'Projects', 'Community Support', 'Certificate'],
//       price: '$129.99',
//       category: 'Programming'
//     },
//     {
//       id: 3,
//       title: 'Physics for Beginners',
//       description: 'Understand fundamental physics concepts including mechanics, thermodynamics, and electromagnetism.',
//       duration: '36 hours',
//       level: 'Intermediate',
//       instructor: 'Dr. Emily Davis',
//       rating: 4.7,
//       students: 1800,
//       image: 'physics',
//       features: ['Lab Simulations', 'Problem Sets', 'Video Demos', 'Certificate'],
//       price: '$89.99',
//       category: 'Science'
//     },
//     {
//       id: 4,
//       title: 'Java Programming',
//       description: 'Comprehensive Java course covering OOP, data structures, and enterprise development.',
//       duration: '72 hours',
//       level: 'Intermediate',
//       instructor: 'James Wilson',
//       rating: 4.6,
//       students: 2200,
//       image: 'java',
//       features: ['Real Projects', 'Code Reviews', 'Career Guidance', 'Certificate'],
//       price: '$149.99',
//       category: 'Programming'
//     },
//     {
//       id: 5,
//       title: 'React.js Mastery',
//       description: 'Build modern web applications with React, Hooks, Context API, and advanced patterns.',
//       duration: '45 hours',
//       level: 'Intermediate',
//       instructor: 'Lisa Rodriguez',
//       rating: 4.9,
//       students: 3200,
//       image: 'react',
//       features: ['Hands-on Projects', 'Component Library', 'Best Practices', 'Certificate'],
//       price: '$119.99',
//       category: 'Programming'
//     },
//     {
//       id: 6,
//       title: 'HTML & CSS Pro',
//       description: 'Master web development fundamentals with modern HTML5, CSS3, and responsive design.',
//       duration: '40 hours',
//       level: 'Beginner',
//       instructor: 'David Kim',
//       rating: 4.5,
//       students: 4100,
//       image: 'html-css',
//       features: ['Layout Challenges', 'Design Systems', 'Portfolio Project', 'Certificate'],
//       price: '$79.99',
//       category: 'Programming'
//     }
//   ];

//   // Filter courses based on active filter
//   useEffect(() => {
//     if (activeFilter === 'All Courses') {
//       setFilteredCourses(courses);
//     } else {
//       const filtered = courses.filter(course => course.category === activeFilter);
//       setFilteredCourses(filtered);
//     }
//   }, [activeFilter]);

//   const handleFilterClick = (filter) => {
//     setActiveFilter(filter);
//   };

//   const handleEnrollClick = (course) => {
//     if (onNavigateToPayment) {
//       onNavigateToPayment(course);
//     } else {
//       // Fallback if payment navigation is not provided
//       alert(`Redirecting to payment for ${course.title}`);
//     }
//   };

//   const getCourseCount = (category) => {
//     if (category === 'All Courses') return courses.length;
//     return courses.filter(course => course.category === category).length;
//   };

//   return (
//     <div className="courses-page">
//       {/* Animated Background */}
//       <div className="animated-bg">
//         <div className="bg-shape shape-1"></div>
//         <div className="bg-shape shape-2"></div>
//         <div className="bg-shape shape-3"></div>
//       </div>

//       {/* Hero Section */}
//       <section className="courses-hero">
//         <div className="container">
//           <h1 className="courses-title">Explore Our Courses</h1>
//           <p className="courses-subtitle">
//             Discover a wide range of courses designed to help you achieve your learning goals. 
//             From beginner to advanced levels, we have something for everyone.
//           </p>
//           <div className="courses-stats">
//             <div className="stat">
//               <div className="stat-number">{courses.length}+</div>
//               <p>Courses Available</p>
//             </div>
//             <div className="stat">
//               <div className="stat-number">17,600+</div>
//               <p>Students Enrolled</p>
//             </div>
//             <div className="stat">
//               <div className="stat-number">4.7</div>
//               <p>Average Rating</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Courses Grid */}
//       <section ref={coursesRef} className="courses-grid-section">
//         <div className="container">
//           <div className="courses-filter">
//             <button 
//               className={`filter-btn ${activeFilter === 'All Courses' ? 'active' : ''}`}
//               onClick={() => handleFilterClick('All Courses')}
//             >
//               All Courses ({getCourseCount('All Courses')})
//             </button>
//             <button 
//               className={`filter-btn ${activeFilter === 'Programming' ? 'active' : ''}`}
//               onClick={() => handleFilterClick('Programming')}
//             >
//               Programming ({getCourseCount('Programming')})
//             </button>
//             <button 
//               className={`filter-btn ${activeFilter === 'Science' ? 'active' : ''}`}
//               onClick={() => handleFilterClick('Science')}
//             >
//               Science ({getCourseCount('Science')})
//             </button>
//             <button 
//               className={`filter-btn ${activeFilter === 'Mathematics' ? 'active' : ''}`}
//               onClick={() => handleFilterClick('Mathematics')}
//             >
//               Mathematics ({getCourseCount('Mathematics')})
//             </button>
//           </div>
          
//           <div className="courses-container">
//             {filteredCourses.map((course, index) => (
//               <div key={course.id} className="course-card" style={{ animationDelay: `${index * 0.1}s` }}>
//                 <div className={`course-image ${course.image}`}>
//                   <div className="course-badge">{course.level}</div>
//                   <div className="course-price">{course.price}</div>
//                   <div className="course-overlay">
//                     <button 
//                       className="preview-btn"
//                       onClick={() => alert(`Previewing ${course.title}`)}
//                     >
//                       Preview
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="course-content">
//                   <div className="course-header">
//                     <h3 className="course-title">{course.title}</h3>
//                     <div className="course-rating">
//                       <span className="stars">⭐ {course.rating}</span>
//                       <span className="students">({course.students})</span>
//                     </div>
//                   </div>
                  
//                   <p className="course-description">{course.description}</p>
                  
//                   <div className="course-instructor">
//                     <span className="instructor-label">Instructor:</span>
//                     <span className="instructor-name">{course.instructor}</span>
//                   </div>
                  
//                   <div className="course-details">
//                     <div className="detail-item">
//                       <span className="detail-icon">⏱️</span>
//                       <span>{course.duration}</span>
//                     </div>
//                     <div className="detail-item">
//                       <span className="detail-icon">👥</span>
//                       <span>{course.students.toLocaleString()}+ students</span>
//                     </div>
//                   </div>
                  
//                   <div className="course-features">
//                     {course.features.map((feature, idx) => (
//                       <span key={idx} className="feature-tag">{feature}</span>
//                     ))}
//                   </div>
                  
//                   <div className="course-actions">
//                     <button 
//                       className="enroll-btn"
//                       onClick={() => handleEnrollClick(course)}
//                     >
//                       Enroll Now - {course.price}
//                     </button>
//                     <button className="wishlist-btn">
//                       ♡
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Show message when no courses found */}
//           {filteredCourses.length === 0 && (
//             <div className="no-courses-message">
//               <h3>No courses found in this category</h3>
//               <p>Try selecting a different filter or browse all courses.</p>
//               <button 
//                 className="btn-primary"
//                 onClick={() => handleFilterClick('All Courses')}
//               >
//                 View All Courses
//               </button>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="courses-cta">
//         <div className="container">
//           <h2>Ready to Start Learning?</h2>
//           <p>Join thousands of students who are already advancing their skills with StudyHub</p>
//           <button className="btn-primary large" onClick={onNavigateToLogin}>
//             Create Free Account
//           </button>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default CoursesPage;






import React, { useEffect, useRef, useState } from 'react';
import '../styles/Courses.css';

const CoursesPage = ({ onNavigateToPayment, onNavigateToLogin }) => {
  const coursesRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('All Courses');
  const [filteredCourses, setFilteredCourses] = useState([]);

  // ✅ Load Razorpay script dynamically
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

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
    if (coursesRef.current) observer.observe(coursesRef.current);

    return () => observer.disconnect();
  }, []);

  const courses = [
    {
      id: 1,
      title: 'Mathematics Fundamentals',
      description: 'Master basic to advanced mathematical concepts including algebra, calculus, and statistics.',
      duration: '48 hours',
      level: 'Beginner to Advanced',
      instructor: 'Dr. Sarah Johnson',
      rating: 4.8,
      students: 2500,
      image: 'math',
      features: ['Video Lectures', 'Practice Problems', 'Quizzes', 'Certificate'],
      price: '$99.99',
      category: 'Mathematics',
      amount: 9999, // in cents (₹99.99)
    },
    {
      id: 2,
      title: 'Python Programming',
      description: 'Learn Python from scratch. Build real-world applications and master data structures.',
      duration: '60 hours',
      level: 'Beginner',
      instructor: 'Prof. Mike Chen',
      rating: 4.9,
      students: 3800,
      image: 'python',
      features: ['Coding Exercises', 'Projects', 'Community Support', 'Certificate'],
      price: '$129.99',
      category: 'Programming',
      amount: 12999,
    },
    {
      id: 3,
      title: 'Physics for Beginners',
      description: 'Understand fundamental physics concepts including mechanics, thermodynamics, and electromagnetism.',
      duration: '36 hours',
      level: 'Intermediate',
      instructor: 'Dr. Emily Davis',
      rating: 4.7,
      students: 1800,
      image: 'physics',
      features: ['Lab Simulations', 'Problem Sets', 'Video Demos', 'Certificate'],
      price: '$89.99',
      category: 'Science',
      amount: 8999,
    },
    {
      id: 4,
      title: 'Java Programming',
      description: 'Comprehensive Java course covering OOP, data structures, and enterprise development.',
      duration: '72 hours',
      level: 'Intermediate',
      instructor: 'James Wilson',
      rating: 4.6,
      students: 2200,
      image: 'java',
      features: ['Real Projects', 'Code Reviews', 'Career Guidance', 'Certificate'],
      price: '$149.99',
      category: 'Programming',
      amount: 14999,
    },
    {
      id: 5,
      title: 'React.js Mastery',
      description: 'Build modern web applications with React, Hooks, Context API, and advanced patterns.',
      duration: '45 hours',
      level: 'Intermediate',
      instructor: 'Lisa Rodriguez',
      rating: 4.9,
      students: 3200,
      image: 'react',
      features: ['Hands-on Projects', 'Component Library', 'Best Practices', 'Certificate'],
      price: '$119.99',
      category: 'Programming',
      amount: 11999,
    },
    {
      id: 6,
      title: 'HTML & CSS Pro',
      description: 'Master web development fundamentals with modern HTML5, CSS3, and responsive design.',
      duration: '40 hours',
      level: 'Beginner',
      instructor: 'David Kim',
      rating: 4.5,
      students: 4100,
      image: 'html-css',
      features: ['Layout Challenges', 'Design Systems', 'Portfolio Project', 'Certificate'],
      price: '$79.99',
      category: 'Programming',
      amount: 7999,
    }
  ];

  // Filter courses
  useEffect(() => {
    if (activeFilter === 'All Courses') {
      setFilteredCourses(courses);
    } else {
      const filtered = courses.filter(course => course.category === activeFilter);
      setFilteredCourses(filtered);
    }
  }, [activeFilter]);

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  // ✅ Razorpay payment integration
  const handleEnrollClick = async (course) => {
    if (onNavigateToPayment) {
      onNavigateToPayment(course);
    }

    const res = await loadRazorpayScript();
    if (!res) {
      alert('Razorpay SDK failed to load. Please check your internet connection.');
      return;
    }

    const options = {
      key: 'rzp_test_ioQq3JhLOeWxyd', // 🟡 Replace with your Razorpay key ID
      amount: course.amount * 100, // amount in paise (₹)
      currency: 'INR',
      name: 'StudyHub Courses',
      description: `Enroll in ${course.title}`,
      image: 'https://yourdomain.com/logo.png', // optional logo URL
      handler: function (response) {
        alert(`Payment successful for ${course.title}!\nPayment ID: ${response.razorpay_payment_id}`);
      },
      prefill: {
        name: 'Your Name',
        email: 'youremail@example.com',
        contact: '9999999999'
      },
      notes: {
        courseName: course.title
      },
      theme: {
        color: '#0d6efd'
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const getCourseCount = (category) => {
    if (category === 'All Courses') return courses.length;
    return courses.filter(course => course.category === category).length;
  };

  return (
    <div className="courses-page">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
      </div>

      {/* Hero Section */}
      <section className="courses-hero">
        <div className="container">
          <h1 className="courses-title">Explore Our Courses</h1>
          <p className="courses-subtitle">
            Discover a wide range of courses designed to help you achieve your learning goals. 
            From beginner to advanced levels, we have something for everyone.
          </p>
          <div className="courses-stats">
            <div className="stat">
              <div className="stat-number">{courses.length}+</div>
              <p>Courses Available</p>
            </div>
            <div className="stat">
              <div className="stat-number">17,600+</div>
              <p>Students Enrolled</p>
            </div>
            <div className="stat">
              <div className="stat-number">4.7</div>
              <p>Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section ref={coursesRef} className="courses-grid-section">
        <div className="container">
          <div className="courses-filter">
            <button 
              className={`filter-btn ${activeFilter === 'All Courses' ? 'active' : ''}`}
              onClick={() => handleFilterClick('All Courses')}
            >
              All Courses ({getCourseCount('All Courses')})
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'Programming' ? 'active' : ''}`}
              onClick={() => handleFilterClick('Programming')}
            >
              Programming ({getCourseCount('Programming')})
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'Science' ? 'active' : ''}`}
              onClick={() => handleFilterClick('Science')}
            >
              Science ({getCourseCount('Science')})
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'Mathematics' ? 'active' : ''}`}
              onClick={() => handleFilterClick('Mathematics')}
            >
              Mathematics ({getCourseCount('Mathematics')})
            </button>
          </div>
          
          <div className="courses-container">
            {filteredCourses.map((course, index) => (
              <div key={course.id} className="course-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={`course-image ${course.image}`}>
                  <div className="course-badge">{course.level}</div>
                  <div className="course-price">{course.price}</div>
                  <div className="course-overlay">
                    <button 
                      className="preview-btn"
                      onClick={() => alert(`Previewing ${course.title}`)}
                    >
                      Preview
                    </button>
                  </div>
                </div>
                
                <div className="course-content">
                  <div className="course-header">
                    <h3 className="course-title">{course.title}</h3>
                    <div className="course-rating">
                      <span className="stars">⭐ {course.rating}</span>
                      <span className="students">({course.students})</span>
                    </div>
                  </div>
                  
                  <p className="course-description">{course.description}</p>
                  
                  <div className="course-instructor">
                    <span className="instructor-label">Instructor:</span>
                    <span className="instructor-name">{course.instructor}</span>
                  </div>
                  
                  <div className="course-details">
                    <div className="detail-item">
                      <span className="detail-icon">⏱️</span>
                      <span>{course.duration}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">👥</span>
                      <span>{course.students.toLocaleString()}+ students</span>
                    </div>
                  </div>
                  
                  <div className="course-features">
                    {course.features.map((feature, idx) => (
                      <span key={idx} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                  
                  <div className="course-actions">
                    <button 
                      className="enroll-btn"
                      onClick={() => handleEnrollClick(course)}
                    >
                      Enroll Now - {course.price}
                    </button>
                    <button className="wishlist-btn">♡</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Show message when no courses found */}
          {filteredCourses.length === 0 && (
            <div className="no-courses-message">
              <h3>No courses found in this category</h3>
              <p>Try selecting a different filter or browse all courses.</p>
              <button 
                className="btn-primary"
                onClick={() => handleFilterClick('All Courses')}
              >
                View All Courses
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="courses-cta">
        <div className="container">
          <h2>Ready to Start Learning?</h2>
          <p>Join thousands of students who are already advancing their skills with StudyHub</p>
          <button className="btn-primary large" onClick={onNavigateToLogin}>
            Create Free Account
          </button>
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;
