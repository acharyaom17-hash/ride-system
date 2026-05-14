import "./Register.css";
import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  // ================= VALIDATION =================
  const validatePassword = (password) => {
    if (!password) return "Password required";
    if (password.length < 6) return "Min 6 characters required";
    if (!/[A-Z]/.test(password)) return "1 uppercase required";
    if (!/[a-z]/.test(password)) return "1 lowercase required";
    if (!/[0-9]/.test(password)) return "1 number required";
    if (!/[@#$%!]/.test(password)) return "1 special symbol required";
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone) return "Phone required";
    if (!/^\d{10}$/.test(phone)) return "Enter valid 10 digit number";
    return "";
  };

  const validateEmail = (email) => {
    if (!email) return "Email required";
    return "";
  };

  // ================= INPUT =================
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  // ================= SEND OTP =================
  const sendOtp = async () => {
    const emailError = validateEmail(form.email);
    if (emailError) {
      setErrors({ email: emailError });
      return;
    }

    const res = await fetch("http://localhost:5000/api/send-email-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: form.email }),
    });

    const data = await res.json();
    setOtpSent(true);
    alert(data.msg);
  };

  // ================= VERIFY OTP =================
  const verifyOtp = async () => {
    const res = await fetch("http://localhost:5000/api/verify-email-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: form.email,
        otp,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setEmailVerified(true);
      alert("Email verified ✅");
    } else {
      alert("Invalid OTP ❌");
    }
  };

  // ================= REGISTER =================
  const handleRegister = async () => {
    const newErrors = {
      firstName: !form.firstName ? "Required" : "",
      lastName: !form.lastName ? "Required" : "",
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      phone: validatePhone(form.phone),
      general: "",
    };

    if (!emailVerified) {
      newErrors.general = "Verify email first";
    }

    if (Object.values(newErrors).some((e) => e !== "")) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          phone: "+91" + form.phone,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // 🔥 AUTO LOGIN AFTER REGISTER
        const loginRes = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        });

        const loginData = await loginRes.json();

        if (loginData.token) {
          localStorage.setItem("token", loginData.token);
          localStorage.setItem("user", JSON.stringify(loginData.user));
          localStorage.setItem("role", loginData.user.role);
          localStorage.setItem("username", loginData.user.firstName);

          window.location.href = "/dashboard";
        }
      } else {
        setErrors({ general: data.msg });
      }
    } catch {
      setErrors({ general: "Server error" });
    }
  };

  // ================= UI =================
  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Create Account</h2>

        {/* NAME */}
        <div className="row">
          <div className="input-group">
            <input
              placeholder="First name"
              value={form.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
            />
            {errors.firstName && <span className="field-error">{errors.firstName}</span>}
          </div>

          <div className="input-group">
            <input
              placeholder="Last name"
              value={form.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
            />
            {errors.lastName && <span className="field-error">{errors.lastName}</span>}
          </div>
        </div>

        {/* EMAIL */}
        <div className="input-group">
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        {/* OTP */}
        {!otpSent ? (
          <button className="primary-btn" onClick={sendOtp}>
            Send OTP
          </button>
        ) : (
          <>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button className="primary-btn" onClick={verifyOtp}>
              Verify OTP
            </button>
          </>
        )}

        {/* PASSWORD */}
        <div className="input-group">
          <div className="password-box">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
            />
            <span className="eye-btn" onClick={() => setShowPass(!showPass)}>
              {showPass ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        {/* PHONE */}
        <div className="input-group phone-group">
          <div className="country-code">+91</div>
          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) =>
              handleChange("phone", e.target.value.replace(/\D/g, ""))
            }
          />
        </div>
        {errors.phone && <span className="field-error">{errors.phone}</span>}

        {/* ERROR */}
        {errors.general && <p className="error">{errors.general}</p>}

        <button className="primary-btn" onClick={handleRegister}>
          Register
        </button>

        <p className="note">
          Already have an account?{" "}
          <Link to="/login" className="login-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;