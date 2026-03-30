// Import useEffect hook for side effects (timer)
import { useEffect } from "react";

// Import navigation hook
import { useNavigate } from "react-router-dom";

// Import CSS for splash screen styling
import "./Splash.css";

// Define Splash component
function Splash() {

  // Hook for navigation
  const navigate = useNavigate();

  // Run effect when component mounts
  useEffect(() => {

    // Set timer to redirect after 2.5 seconds
    const timer = setTimeout(() => {
      navigate("/login"); // Navigate to login page
    }, 2500); // 2.5 seconds delay

    // Cleanup function to clear timer when component unmounts
    return () => clearTimeout(timer);

  }, [navigate]);

  return (
    // Main splash container
    <div className="splash">

      {/* Logo container */}
      <div className="logo-box">

        {/* App logo */}
        <img
          src="/logo.png"  // Logo should be placed in public folder
          alt="Central Bank"
        />
      </div>

      {/* App title */}
      <h1>IDBI Web</h1>

    </div>
  );
}

// Export Splash component
export default Splash;