// Import CSS for styling login page
import "./Login.css";

// Import Link for navigation and useNavigate for programmatic routing
import { Link, useNavigate } from "react-router-dom";

// Import icons for show/hide password functionality
import { FaEye, FaEyeSlash } from "react-icons/fa";

// Import useState hook for managing state
import { useState } from "react";

// Define Login component
export default function Login() {

  // State to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);

  // State to store username input
  const [username, setUsername] = useState("");

  // State to store password input
  const [password, setPassword] = useState("");

  // Hook for navigation
  const navigate = useNavigate();

  // Handle login button click
  const handleLogin = () => {

    // Dummy login validation
    if (username === "7008533247" && password === "Idbi@2026") {

      // Navigate to dashboard on success
      navigate("/dashboard");

    } else {

      // Show error if credentials are invalid
      alert("Invalid Username or Password");
    }
  };

  return (
    // Main container
    <div className="login-container">

      {/* Login card */}
      <div className="login-card">

        {/* Logo */}
        <img src="/logo.png" alt="logo" className="logo" />

        {/* Heading */}
        <h2>Login to your Account</h2>

        {/* ================= Username ================= */}
        <div className="form-group">
          <label>Username</label>

          {/* Username input field */}
          <input
            type="text"
            placeholder="Enter your Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        {/* ================= Password ================= */}
        <div className="form-group">
          <label>Password</label>

          <div className="password-box">

            {/* Password input field */}
            <input
              type={showPassword ? "text" : "password"} // Toggle visibility
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* Eye icon toggle */}
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
        </div>

        {/* Login button */}
        <button onClick={handleLogin}>Login</button>

        {/* ================= Footer Section ================= */}
        <div className="footer">

          {/* Remember Me checkbox */}
          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember Me</label>
          </div>

          {/* Forgot Password link */}
          <Link to="/change-password">Forgot Password?</Link>
        </div>

      </div>
    </div>
  );
}