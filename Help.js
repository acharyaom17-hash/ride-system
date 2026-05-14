import "./Help.css";
import { useState } from "react";

function Help() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const [showAuth, setShowAuth] = useState(false);

  const handleContact = async () => {
    if (!token) {
      setShowAuth(true);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/admin/helps", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: user?.name || "User",
          message: "User requested support",
        }),
      });

      const data = await res.json();

      if (data) {
        alert("Support request submitted successfully!");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="support-page">
        <div className="support-container fade-in">

          <h2 className="title">Help & Support</h2>

          {/* FAQ SECTION */}
          <div className="faq-section">
            <h3>FAQs</h3>

            <div className="faq-item">
              <span>🚗</span>
              <div>
                <h4>How do I book a ride?</h4>
                <p>Go to Book Now, enter locations, choose vehicle, and confirm.</p>
              </div>
            </div>

            <div className="faq-item">
              <span>❌</span>
              <div>
                <h4>How do I cancel a booking?</h4>
                <p>Open My Bookings and click cancel before ride time.</p>
              </div>
            </div>

            <div className="faq-item">
              <span>📞</span>
              <div>
                <h4>Driver didn’t arrive?</h4>
                <p>Contact support immediately using below options.</p>
              </div>
            </div>
          </div>

          {/* CONTACT SECTION */}
          <div className="contact-box">
            <h3>Contact Support</h3>

            <div className="contact-item">
              📞 +91 9876543210
            </div>

            <div className="contact-item">
              📧 support@ridex.com
            </div>

            <button className="primary-btn" onClick={handleContact}>
              Request Support
            </button>
          </div>

        </div>
      </div>

      {/* LOGIN POPUP */}
      {showAuth && (
        <div className="overlay">
          <div className="auth-box">
            <h3>Login Required</h3>
            <p>Please login or register first.</p>

            <div className="auth-buttons">
              <button onClick={() => (window.location.href = "/login")}>
                Login
              </button>

              <button
                className="outline"
                onClick={() => (window.location.href = "/register")}
              >
                Register
              </button>
            </div>

            <span className="close" onClick={() => setShowAuth(false)}>×</span>
          </div>
        </div>
      )}
    </>
  );
}

export default Help;