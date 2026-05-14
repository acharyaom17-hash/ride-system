import "./Support.css";
import { useState } from "react";

function Feedback() {
  const token = localStorage.getItem("token");
  const [showAuth, setShowAuth] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    rating: 5,
    message: "",
  });

  // ✅ SUBMIT FUNCTION (CONNECTED TO BACKEND)
  const handleSubmit = async () => {
    if (!token) {
      setShowAuth(true);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/admin/feedbacks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data) {
        alert("Thank you for your feedback!");

        setForm({
          name: "",
          email: "",
          rating: 5,
          message: "",
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="support-page">
        <div className="support-card fade-in">
          <h2>Share Your Feedback</h2>

          <input
            placeholder="Your name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Your email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <label>Rating</label>
          <select
            value={form.rating}
            onChange={(e) =>
              setForm({ ...form, rating: Number(e.target.value) })
            }
          >
            <option value={5}>5 - Excellent</option>
            <option value={4}>4 - Good</option>
            <option value={3}>3 - Average</option>
            <option value={2}>2 - Poor</option>
            <option value={1}>1 - Bad</option>
          </select>

          <textarea
            placeholder="Write your feedback"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          <button className="primary-btn" onClick={handleSubmit}>
            Submit Feedback
          </button>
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

export default Feedback;