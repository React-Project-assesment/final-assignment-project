// Import React hook for state management
import { useState } from "react";

// Import routing utilities
import { NavLink, useNavigate } from "react-router-dom";

// Import CSS for styling
import "./LanguageUpdate.css";

// Import Profile modal component
import ProfileDetails from "../profileDetailsComponents/ProfileDetails";

// Define functional component
export default function LanguageUpdate() {

  // Hook for navigation
  const navigate = useNavigate();

  // State to toggle profile dropdown menu
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // State to control success modal visibility
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Static data (can be replaced with API later)
  const [vpaId] = useState("3456789pabaitra@cbin");
  const [deviceSerialNumber] = useState("9003567823456");
  const [currentLanguage] = useState("Odia");

  // State for selected language update
  const [languageUpdate, setLanguageUpdate] = useState("");

  // State to control profile modal visibility
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Logout function → redirect to login page
  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  // Open profile modal and close dropdown
  const handleViewProfile = () => {
    setShowProfileModal(true);
    setShowProfileMenu(false);
  };

  // Reset selected language
  const handleCancel = () => {
    setLanguageUpdate("");
  };

  // Handle update button click
  const handleUpdate = () => {

    // Validation check
    if (!languageUpdate) {
      alert("Please select language update");
      return;
    }

    // Show success modal
    setShowSuccessModal(true);
  };

  // Close success modal and reset dropdown
  const handleCloseModal = () => {
    setShowSuccessModal(false);
    setLanguageUpdate("");
  };

  return (
    // Main page container
    <div className="lu-page">

      {/* ================= Top Navigation Bar ================= */}
      <div className="topbar">

        {/* Left side (logo + menu icon) */}
        <div className="topbar-left">
          <img
            src="/logo.png"
            alt="Central Bank of India"
            className="top-logo"
          />
          <div className="menu-icon">☰</div>
        </div>

        {/* User profile section */}
        <div className="user-menu-wrapper">

          {/* Clickable user badge */}
          <div
            className="user-badge clickable"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="avatar">SB</div>
            <span>Stebin Ben</span>
          </div>

          {/* Dropdown menu */}
          {showProfileMenu && (
            <div className="profile-dropdown">

              {/* View profile button */}
              <button className="dropdown-item" onClick={handleViewProfile}>
                View Profile
              </button>

              {/* Logout button */}
              <button className="dropdown-item logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ================= Layout (Sidebar + Main Content) ================= */}
      <div className="layout">

        {/* Sidebar navigation */}
        <aside className="sidebar">
          <nav>

            {/* Dashboard link */}
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              Dashboard
            </NavLink>

            {/* Transaction Reports link */}
            <NavLink
              to="/transaction-reports"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              Transaction Reports
            </NavLink>

            {/* QR Details link */}
            <NavLink
              to="/qr-details"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              QR Details
            </NavLink>

            {/* Language Update link */}
            <NavLink
              to="/language-update"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              Language Update
            </NavLink>

            {/* Help & Support link */}
            <NavLink
              to="/help-support"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              Help & Support
            </NavLink>

          </nav>
        </aside>

        {/* ================= Main Content ================= */}
        <main className="lu-main">

          {/* Page title */}
          <h2 className="page-title">Language Update</h2>

          {/* Card container */}
          <div className="language-card">

            {/* Form grid */}
            <div className="language-grid">

              {/* VPA ID field */}
              <div className="field-group">
                <label>VPA ID</label>
                <input type="text" value={vpaId} readOnly />
              </div>

              {/* Device Serial Number field */}
              <div className="field-group">
                <label>Device Serial Number</label>
                <input type="text" value={deviceSerialNumber} readOnly />
              </div>

              {/* Current Language field */}
              <div className="field-group">
                <label>Current Language</label>
                <input type="text" value={currentLanguage} readOnly />
              </div>

              {/* Language update dropdown */}
              <div className="field-group">
                <label>Language Update</label>
                <select
                  value={languageUpdate}
                  onChange={(e) => setLanguageUpdate(e.target.value)}
                >
                  <option value="">Select Language Update</option>
                  <option value="Odia">Odia</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Bengali">Bengali</option>
                </select>
              </div>

            </div>

            {/* Action buttons */}
            <div className="action-row">

              {/* Cancel button */}
              <button className="cancel-btn" onClick={handleCancel}>
                Cancel
              </button>

              {/* Update button */}
              <button className="update-btn" onClick={handleUpdate}>
                Update
              </button>

            </div>
          </div>
        </main>
      </div>

      {/* ================= Success Modal ================= */}
      {showSuccessModal && (
        <div className="success-modal-overlay">
          <div className="success-modal">

            {/* Success message */}
            <p className="success-message">
              Language update request
              <br />
              Initiated Successfully
            </p>

            {/* Success icon */}
            <div className="success-icon-wrap">
              <div className="success-icon">✓</div>
            </div>

            {/* Close button */}
            <button className="success-close-btn" onClick={handleCloseModal}>
              Close
            </button>

          </div>
        </div>
      )}

      {/* ================= Profile Modal ================= */}
      {showProfileModal && (
        <ProfileDetails onClose={() => setShowProfileModal(false)} />
      )}

    </div>
  );
}