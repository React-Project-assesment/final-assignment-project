// Import useState hook for managing component state
import { useState } from "react";

// Import CSS for styling dashboard
import "./Dashboard.css";

// Import navigation utilities
import { useNavigate, NavLink } from "react-router-dom";

// Import Profile modal component
import ProfileDetails from "../profileDetailsComponents/ProfileDetails";

// IMPORTANT: Core Dashboard flow
// - User selects a VPA (virtual payment address) in modal
// - onProceed: apply selected VPA, show loading, then set stats
// - The selected VPA drives displayed data and username
// - User can open profile menu and logout

// List of available VPA IDs
const vpaList = [
  "Nitish.kumar@idbi.in",
  "aditi.rao@idbi.in",
  "k.P@idbi.in",
  "Pabitra.hota@cbin",
];

// Mock data for dashboard stats
const mockStats = {
  "Nitish.kumar@idbi.in": {
    totalTransactions: "20.7K",
    totalAmount: "76,000 cr",
    username: "Test User",
  },
  "aditi.rao@idbi.in": {
    totalTransactions: "14.2K",
    totalAmount: "41,500 cr",
    username: "Test User",
  },
  "k.P@idbi.in": {
    totalTransactions: "18.9K",
    totalAmount: "63,200 cr",
    username: "Test User",
  },

   "Pabitra.hota@idbi.in": {
    totalTransactions: "18.9K",
    totalAmount: "63,200 cr",
    username: "Test User",
  },
};

// Main Dashboard component
export default function Dashboard() {

  // State to control VPA selection modal visibility
  const [showModal, setShowModal] = useState(true);

  // State to store selected VPA from list
  const [selectedVpa, setSelectedVpa] = useState(vpaList[0]);

  // State to store active VPA after selection
  const [activeVpa, setActiveVpa] = useState("");

  // State to store dashboard stats
  const [stats, setStats] = useState(null);

  // State for loading indicator
  const [loading, setLoading] = useState(false);

  // State for profile dropdown menu
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // State for profile modal visibility
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Hook for navigation
  const navigate = useNavigate();

  // Logout handler → redirects to login page
  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  // Open profile modal and close dropdown
  const handleViewProfile = () => {
    setShowProfileModal(true);
    setShowProfileMenu(false);
  };

  // Handle Proceed button click
  const handleProceed = () => {

    // Validation: ensure VPA is selected
    if (!selectedVpa) {
      alert("Please select a VPA");
      return;
    }

    // Close modal and show loading
    setShowModal(false);
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {

      // Set active VPA
      setActiveVpa(selectedVpa);

      // Set stats based on selected VPA
      setStats(
        mockStats[selectedVpa] || {
          totalTransactions: "20.7K",
          totalAmount: "76,000 cr",
          username: "Test User",
        }
      );

      // Stop loading
      setLoading(false);
    }, 400);
  };

  // Handle cancel button → close modal
  const handleCancel = () => {
    setShowModal(false);
  };

  return (
    // Main wrapper
    <div className="dashboard-wrapper">

      {/* ================= Topbar ================= */}
      <div className="topbar">

        {/* Logo section */}
        <div className="topbar-left">
          <img
            src="/logo.png"
            alt="Central Bank of India"
            className="top-logo"
          />
        </div>

        {/* User profile section */}
        <div className="user-menu-wrapper">

          {/* User badge (clickable) */}
          <div
            className="user-badge clickable"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="avatar">SB</div>
            <span>{stats?.username || "Test User"}</span>
          </div>

          {/* Profile dropdown */}
          {showProfileMenu && (
            <div className="profile-dropdown">

              {/* View Profile option */}
              <button className="dropdown-item" onClick={handleViewProfile}>
                View Profile
              </button>

              {/* Logout option */}
              <button className="dropdown-item logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ================= Layout ================= */}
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
        <main className="main">

          {/* Header section */}
          <div className="main-header">
            <h2 className="page-title">Dashboard</h2>

            {/* Date filter dropdown */}
            <select className="date-filter" defaultValue="Today">
              <option>Today</option>
              <option>Yesterday</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>

          {/* Display selected VPA */}
          {activeVpa && (
            <p className="vpa-label">
              <strong>VAP ID :</strong> {activeVpa}
            </p>
          )}

          {/* Loading text */}
          {loading && <p className="loading-text">Fetching dashboard data...</p>}

          {/* Stats display */}
          {!loading && stats && (
            <div className="stats-row">

              {/* Transactions card */}
              <div className="stat-card">
                <div className="stat-left">
                  <div className="stat-icon blue">⇄</div>
                  <div className="stat-text">
                    <p className="stat-label">Total No Of Transaction</p>
                  </div>
                </div>
                <p className="stat-value">{stats.totalTransactions}</p>
              </div>

              {/* Amount card */}
              <div className="stat-card">
                <div className="stat-left">
                  <div className="stat-icon teal">₹</div>
                  <div className="stat-text">
                    <p className="stat-label">Total Amount</p>
                  </div>
                </div>
                <p className="stat-value">{stats.totalAmount}</p>
              </div>

            </div>
          )}
        </main>
      </div>

      {/* ================= VPA Selection Modal ================= */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            {/* Modal title */}
            <h3>Select VPA</h3>
            <p>Select a VPA to Proceed</p>

            {/* VPA radio list */}
            <div className="vpa-list">
              {vpaList.map((vpa) => (
                <label key={vpa} className="vpa-option">
                  <input
                    type="radio"
                    name="vpa"
                    value={vpa}
                    checked={selectedVpa === vpa}
                    onChange={(e) => setSelectedVpa(e.target.value)}
                  />
                  <span>{vpa}</span>
                </label>
              ))}
            </div>

            {/* Modal buttons */}
            <div className="modal-buttons">
              <button className="btn-cancel" onClick={handleCancel}>
                Cancel
              </button>
              <button className="btn-proceed" onClick={handleProceed}>
                Proceed
              </button>
            </div>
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