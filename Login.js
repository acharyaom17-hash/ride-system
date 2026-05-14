import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        // ✅ SAVE EVERYTHING
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user)); // 🔥 IMPORTANT
        localStorage.setItem("role", data.user.role || "user");

        // ✅ REDIRECT
        navigate("/dashboard");
      } else {
        alert(data.msg || "Login failed");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>User Login</h2>

        <form onSubmit={handleLogin}>
          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* PASSWORD WITH EYE */}
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <span
              onClick={() => setShowPass(!showPass)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
              }}
            >
              {showPass ? "🙈" : "👁️"}
            </span>
          </div>

          {/* 🔥 FORGOT PASSWORD */}
          <div style={{ textAlign: "right", marginTop: "8px" }}>
            <Link to="/forgot" className="forgot-link">
              Forgot Password?
            </Link>
          </div>

          <button type="submit">Login</button>
        </form>

        <p>
          Not registered? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;