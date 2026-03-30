// Import CSS for styling Change Password page
import "./ChangePassword.css";

// Import useState hook for managing component state
import { useState } from "react";

// Import icons for show/hide password functionality
import { FaEye, FaEyeSlash } from "react-icons/fa";

// Import navigation hook
import { useNavigate } from "react-router-dom";

// Define ChangePassword component
export default function ChangePassword() {

  // State to toggle visibility of current password
  const [showCurrent, setShowCurrent] = useState(false);

  // State to toggle visibility of new password
  const [showNew, setShowNew] = useState(false);

  // State to toggle visibility of confirm password
  const [showConfirm, setShowConfirm] = useState(false);

  // State to store current password input
  const [currentPassword, setCurrentPassword] = useState("");

  // State to store new password input
  const [newPassword, setNewPassword] = useState("");

  // State to store confirm password input
  const [confirmPassword, setConfirmPassword] = useState("");

  // Hook for navigation
  const navigate = useNavigate();

  // Handle update password button click
  const handleUpdatePassword = () => {

    // Check if any field is empty
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    // Check if new password and confirm password match
    if (newPassword !== confirmPassword) {
      alert("New Password and Confirm Password do not match");
      return;
    }

    // Navigate to verification code page
    navigate("/verification-code");
  };

  return (
    // Main container
    <div className="cp-container">

      {/* Card layout */}
      <div className="cp-card">

        {/* Logo */}
        <img src="/logo.png" alt="logo" className="logo" />

        {/* Heading */}
        <h2>Password Change Required</h2>

        {/* ================= Current Password ================= */}
        <div className="form-group">
          <label>Current Password</label>

          <div className="password-box">

            {/* Input field */}
            <input
              type={showCurrent ? "text" : "password"} // Toggle visibility
              placeholder="Enter your password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />

            {/* Eye icon toggle */}
            <span
              className="eye-icon"
              onClick={() => setShowCurrent(!showCurrent)}
            >
              {showCurrent ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
        </div>

        {/* ================= New Password ================= */}
        <div className="form-group">
          <label>New Password</label>

          <div className="password-box">

            {/* Input field */}
            <input
              type={showNew ? "text" : "password"} // Toggle visibility
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            {/* Eye icon toggle */}
            <span
              className="eye-icon"
              onClick={() => setShowNew(!showNew)}
            >
              {showNew ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
        </div>

        {/* ================= Confirm Password ================= */}
        <div className="form-group">
          <label>Confirm Password</label>

          <div className="password-box">

            {/* Input field */}
            <input
              type={showConfirm ? "text" : "password"} // Toggle visibility
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {/* Eye icon toggle */}
            <span
              className="eye-icon"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
        </div>

        {/* Submit button */}
        <button onClick={handleUpdatePassword}>
          Update Password
        </button>

      </div>
    </div>
  );
}