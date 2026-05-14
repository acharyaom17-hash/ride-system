import "./AdminLogin.css";
import { useState } from "react";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        role: "admin",
      }),
    });

    const data = await res.json();
if (data.token) {
  localStorage.setItem("token", data.token);
   localStorage.setItem("role", "admin");
  localStorage.setItem("username", "Admin");
  localStorage.setItem("isLoggedIn", "true");
  window.location.href = "/admin-dashboard";
}

  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Admin Login</h2>

        <input
          type="email"
          placeholder="Admin email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="password-box">
          <input
            type={showPass ? "text" : "password"}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            className="eye-icon"
            onClick={() => setShowPass(!showPass)}
          >
            {showPass ? "🙈" : "👁"}
          </span>
        </div>

        {error && <p className="error">{error}</p>}

        <button className="primary-btn" onClick={handleLogin}>
          Login as Admin
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;
