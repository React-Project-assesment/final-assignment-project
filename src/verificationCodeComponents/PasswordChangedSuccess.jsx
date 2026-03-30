import "./PasswordChangedSuccess.css";

// Import hook to programmatically navigate between routes
import { useNavigate } from "react-router-dom";

// Define the functional component
export default function PasswordChangedSuccess() {

  // Initialize navigate function for routing
  const navigate = useNavigate();

  // Function to redirect user to login page
  const handleLoginRedirect = () => {
    navigate("/login");
  };

  return (
    <div className="success-container">

      {/* Card section to display content */}
      <div className="success-card">

        {/* Display logo image */}
        <img src="/logo.png" alt="logo" className="success-logo" />

        {/* Heading message */}
        <h1>Password Changed Successfully!</h1>

        {/* Informational message */}
        <p>
          The password has been changed successfully, you can now login with the new password
        </p>

        {/* Button to redirect user to login page */}
        <button className="success-btn" onClick={handleLoginRedirect}>
          Continue to Login
        </button>
      </div>
    </div>
  );
}