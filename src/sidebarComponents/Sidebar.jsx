// Import NavLink for navigation with active link styling
import { NavLink } from "react-router-dom";

// Import CSS for sidebar styling
import "./Sidebar.css";

// Define the Sidebar functional component
export default function Sidebar() {
  return (
    // Sidebar container
    <aside className="sidebar">

      {/* Navigation section */}
      <nav>

        {/* Link to Dashboard page */}
        <NavLink to="/dashboard" className="nav-item">
          Dashboard
        </NavLink>

        {/* Link to Transaction Reports page */}
        <NavLink to="/transaction-reports" className="nav-item">
          Transaction Reports
        </NavLink>

        {/* Link to QR Details page */}
        <NavLink to="/qr-details" className="nav-item">
          QR Details
        </NavLink>

        {/* Link to Language Update page */}
        <NavLink to="/language-update" className="nav-item">
          Language Update
        </NavLink>

        {/* Link to Help & Support page */}
        <NavLink to="/help-support" className="nav-item">
          Help & Support
        </NavLink>

      </nav>
    </aside>
  );
}