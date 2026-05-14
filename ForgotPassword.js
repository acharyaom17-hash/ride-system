import "./Login.css";
import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("email"); 
  // email → otp → reset

  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [message, setMessage] = useState("");

  // Step 1: send OTP
  const sendOtp = async () => {
    if (!email) return;

    // simulate OTP send
    console.log("OTP for", email, "is 123456");
    setStep("otp");
    setMessage("OTP sent to your email");
  };

  // Step 2: verify OTP
  const verifyOtp = () => {
    if (otp === "123456") {
      setStep("reset");
      setMessage("");
    } else {
      setMessage("Invalid OTP");
    }
  };

  // Step 3: reset password
  const resetPassword = () => {
    if (!newPass || !confirmPass) {
      setMessage("Fill both fields");
      return;
    }

    if (newPass !== confirmPass) {
      setMessage("Passwords do not match");
      return;
    }

    setMessage("Password reset successful");
    setStep("done");
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Forgot Password</h2>

        {/* STEP 1: EMAIL */}
        {step === "email" && (
          <>
            <p className="note">
              Enter your email to receive OTP.
            </p>

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className="primary-btn"
              disabled={!email}
              onClick={sendOtp}
            >
              Send OTP
            </button>
          </>
        )}

        {/* STEP 2: OTP */}
        {step === "otp" && (
          <>
            <p className="note">Enter OTP sent to email.</p>

            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              className="primary-btn"
              onClick={verifyOtp}
            >
              Verify OTP
            </button>
          </>
        )}

        {/* STEP 3: RESET PASSWORD */}
        {step === "reset" && (
          <>
            <p className="note">
              Enter your new password.
            </p>

            <input
              type="password"
              placeholder="New password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPass}
              onChange={(e) =>
                setConfirmPass(e.target.value)
              }
            />

            <button
              className="primary-btn"
              onClick={resetPassword}
            >
              Reset Password
            </button>
          </>
        )}

        {/* STEP 4: DONE */}
        {step === "done" && (
          <>
            <p className="note">{message}</p>
            <Link to="/login">Back to Login</Link>
          </>
        )}

        {message && step !== "done" && (
          <p className="error">{message}</p>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
