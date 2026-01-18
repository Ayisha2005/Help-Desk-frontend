import "./Login.css";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();

  // LOAD REMEMBERED CREDENTIALS
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("rememberMe"));
    if (saved) {
      setEmail(saved.email);
      setPassword(saved.password);
      setRemember(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const matchedUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!matchedUser) {
      alert("Invalid Email or Password");
      return;
    }

    // REMEMBER ME SAVE
    if (remember) {
      localStorage.setItem(
        "rememberMe",
        JSON.stringify({ email, password })
      );
    } else {
      localStorage.removeItem("rememberMe");
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(matchedUser));

    navigate("/dashboard");
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h1>HelpDesk</h1>
        <p>Welcome to HelpDesk</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="login-options">
            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>

            <Link className="forgot" to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="link">
          New user? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}