import "./VerificationCode.css";

// Import React hook for state management
import { useState } from "react";

// Import hook for navigation between routes
import { useNavigate } from "react-router-dom";

// Define the functional component
export default function VerificationCode() {

  // State to store 6-digit OTP as an array
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  // Hook to handle navigation
  const navigate = useNavigate();

   // Function to handle input change in OTP fields
  // Allow only single digit (0-9)
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    // Copy current OTP array
    // Update the specific index with new value
    // Update state
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input field if value entered
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  // Function to handle backspace navigation
  const handleKeyDown = (e, index) => {

    // If backspace pressed on empty field, move to previous input
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  // Function to handle Continue button click
  const handleContinue = () => {

    // Join OTP array into a single string
    const code = otp.join("");
    // Validate OTP length
    if (code.length !== 6) {
      alert("Please enter 6-digit verification code");
      return;
    }

   // Navigate to success page after verification
    navigate("/password-changed-success");
  };

  return (
    // Main container
    <div className="verify-container">

      {/* Card layout */}
      <div className="verify-card">

        {/* Logo */}
        <img src="/logo.png" alt="logo" className="verify-logo" />

        {/* Heading */}
        <h2>Verification Code</h2>

        {/* Instruction text */}
        <p>We've send you code on your Mobile Number</p>

        {/* OTP input fields */}
        <div className="otp-boxes">

          {/* Loop through OTP array to create 6 input boxes */}
          {otp.map((digit, index) => (
            <input
              key={index} // Unique key for each input
              id={`otp-${index}`} // ID for focus handling
              type="text" // Input type
              maxLength="1" // Only one character allowed
              value={digit} // Bind value from state
              onChange={(e) => handleChange(e.target.value, index)} // Handle input change
              onKeyDown={(e) => handleKeyDown(e, index)} // Handle backspace navigation
              className="otp-input" // Styling class
            />
          ))}

        </div>

        {/* Continue button */}
        <button className="continue-btn" onClick={handleContinue}>
          Continue
        </button>

        {/* Resend section */}
        <div className="resend-row">
          <span>Did not receive the Message? Check your Inbox</span>

          {/* Resend button (can be linked to API later) */}
          <button className="resend-btn">Resend code</button>
        </div>

      </div>
    </div>
  );
}