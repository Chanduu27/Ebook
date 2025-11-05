import React, { useState } from 'react';
import '../styles/PaymentPage.css';

const PaymentPage = ({ course, onPaymentSuccess, onBackToCourses }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('phonepe');
  const [showPhonePeModal, setShowPhonePeModal] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    
    if (selectedPaymentMethod === 'phonepe') {
      setShowPhonePeModal(true);
    } else {
      // Handle other payment methods
      processPayment();
    }
  };

  const processPayment = () => {
    setPaymentProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setPaymentProcessing(false);
      alert(`Payment successful for ${course.title}!`);
      onPaymentSuccess();
    }, 3000);
  };

  const handlePhonePePayment = () => {
    setPaymentProcessing(true);
    
    // Simulate PhonePe payment process
    setTimeout(() => {
      setPaymentProcessing(false);
      setShowPhonePeModal(false);
      alert('PhonePe payment successful!');
      onPaymentSuccess();
    }, 4000);
  };

  if (!course) {
    return (
      <div className="payment-page">
        <div className="container">
          <div className="error-message">
            <h2>No course selected</h2>
            <button onClick={onBackToCourses} className="btn-primary">
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="container">
        <button onClick={onBackToCourses} className="back-btn">
          ← Back to Courses
        </button>

        <div className="payment-layout">
          {/* Course Summary */}
          <div className="payment-summary">
            <h2>Course Summary</h2>
            <div className="course-card-summary">
              <h3>{course.title}</h3>
              <p className="instructor">Instructor: {course.instructor}</p>
              <p className="duration">Duration: {course.duration}</p>
              <p className="level">Level: {course.level}</p>
              <div className="price-section">
                <span className="course-price">{course.price}</span>
              </div>
            </div>

            <div className="features-list">
              <h4>What's included:</h4>
              <ul>
                {course.features.map((feature, index) => (
                  <li key={index}>✓ {feature}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment Form */}
          <div className="payment-form-container">
            <h2>Payment Details</h2>
            
            {/* Payment Method Selection */}
            <div className="payment-methods">
              <h3>Select Payment Method</h3>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="phonepe"
                    checked={selectedPaymentMethod === 'phonepe'}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                  />
                  <div className="payment-option-content">
                    <div className="payment-icon phonepe">PhonePe</div>
                    <span>PhonePe UPI</span>
                  </div>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={selectedPaymentMethod === 'card'}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                  />
                  <div className="payment-option-content">
                    <div className="payment-icon card">💳</div>
                    <span>Credit/Debit Card</span>
                  </div>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="netbanking"
                    checked={selectedPaymentMethod === 'netbanking'}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                  />
                  <div className="payment-option-content">
                    <div className="payment-icon bank">🏦</div>
                    <span>Net Banking</span>
                  </div>
                </label>
              </div>
            </div>

            {selectedPaymentMethod === 'card' && (
              <form onSubmit={handlePaymentSubmit} className="payment-form">
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      maxLength="5"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      maxLength="3"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="pay-now-btn"
                  disabled={paymentProcessing}
                >
                  {paymentProcessing ? 'Processing...' : `Pay ${course.price}`}
                </button>
              </form>
            )}

            {selectedPaymentMethod !== 'card' && (
              <button 
                onClick={handlePaymentSubmit}
                className="pay-now-btn direct-pay"
                disabled={paymentProcessing}
              >
                {paymentProcessing ? 'Processing...' : `Pay ${course.price} with ${selectedPaymentMethod === 'phonepe' ? 'PhonePe' : 'Net Banking'}`}
              </button>
            )}

            <div className="security-notice">
              <p>🔒 Your payment information is secure and encrypted</p>
            </div>
          </div>
        </div>

        {/* PhonePe Modal */}
        {showPhonePeModal && (
          <div className="modal-overlay">
            <div className="phonepe-modal">
              <div className="modal-header">
                <h3>Complete Payment with PhonePe</h3>
                <button 
                  className="close-btn"
                  onClick={() => setShowPhonePeModal(false)}
                  disabled={paymentProcessing}
                >
                  ×
                </button>
              </div>

              <div className="modal-content">
                {!paymentProcessing ? (
                  <>
                    <div className="phonepe-animation">
                      <div className="phonepe-logo">PhonePe</div>
                      <div className="wave-animation"></div>
                      <div className="qr-code">
                        <div className="qr-placeholder">
                          <div className="qr-lines"></div>
                          <div className="phonepe-icon">P</div>
                        </div>
                      </div>
                    </div>

                    <div className="payment-info">
                      <div className="amount">Amount: {course.price}</div>
                      <div className="course-name">Course: {course.title}</div>
                    </div>

                    <div className="payment-steps">
                      <h4>How to pay:</h4>
                      <ol>
                        <li>Open PhonePe app on your phone</li>
                        <li>Tap on 'Scan & Pay'</li>
                        <li>Scan the QR code above</li>
                        <li>Confirm the payment</li>
                      </ol>
                    </div>

                    <div className="action-buttons">
                      <button 
                        className="btn-primary"
                        onClick={handlePhonePePayment}
                      >
                        I've Completed Payment
                      </button>
                      <button 
                        className="btn-secondary"
                        onClick={() => setShowPhonePeModal(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="payment-processing">
                    <div className="loading-spinner"></div>
                    <h3>Processing Payment...</h3>
                    <p>Please wait while we confirm your payment</p>
                    <div className="processing-animation">
                      <div className="dot"></div>
                      <div className="dot"></div>
                      <div className="dot"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;