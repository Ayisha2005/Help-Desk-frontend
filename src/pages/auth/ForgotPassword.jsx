import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  // STEP 1: SEND OTP
  const sendOtp = () => {
    const userExists = users.find((u) => u.email === email);
    if (!userExists) {
      alert("Email not registered");
      return;
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpCode);

    alert("Your OTP is: " + otpCode); // DEMO PURPOSE
    setStep(2);
  };

  // STEP 2: VERIFY OTP
  const verifyOtp = () => {
    if (otp !== generatedOtp) {
      alert("Invalid OTP");
      return;
    }
    setStep(3);
  };

  // STEP 3: RESET PASSWORD
  const resetPassword = () => {
    const updatedUsers = users.map((u) =>
      u.email === email ? { ...u, password: newPassword } : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    alert("Password updated successfully");

    navigate("/login");
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h2>Forgot Password</h2>

        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Enter registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={sendOtp}>Send OTP</button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button onClick={verifyOtp}>Verify OTP</button>
          </>
        )}

        {step === 3 && (
          <>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button onClick={resetPassword}>Update Password</button>
          </>
        )}
      </div>
    </div>
  );
}