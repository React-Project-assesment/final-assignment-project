// Import React and useState hook
import React, { useState } from "react";

// Import CSS for styling Help & Support page
import "./HelpSupport.css";

// Import routing utilities
import { NavLink, useNavigate } from "react-router-dom";

// Import Raise Ticket modal component
import RaiseTicketModal from "./RaiseTicketModal";

// Import Profile modal component
import ProfileDetails from "../profileDetailsComponents/ProfileDetails";

// Mock ticket data (can be replaced with API later)
const ticketData = [
  {
    id: "1238719163291",
    raisedOn: "15/01/2026, 11:23:32 AM",
    number: "+91 9349872421",
    operation: "Transaction Declined",
    status: "Pending",
  },
  {
    id: "1238719163291",
    raisedOn: "15/01/2026, 11:23:32 AM",
    number: "+91 9349872421",
    operation: "Transaction Declined",
    status: "Unresolved",
  },
  {
    id: "1238719163291",
    raisedOn: "15/01/2026, 11:23:32 AM",
    number: "+91 9349872421",
    operation: "Transaction Declined",
    status: "Resolved",
  },
  {
    id: "1238719163291",
    raisedOn: "15/01/2026, 11:23:32 AM",
    number: "+91 9349872421",
    operation: "Transaction Declined",
    status: "Resolved",
  },
];

// Main HelpSupport component
export default function HelpSupport() {

  // State to toggle profile dropdown
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Hook for navigation
  const navigate = useNavigate();

  // State to control Raise Ticket modal visibility
  const [showRaiseTicketModal, setShowRaiseTicketModal] = useState(false);

  // State to control Profile modal visibility
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Logout handler → redirect to login
  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  // Open profile modal and close dropdown
  const handleViewProfile = () => {
    setShowProfileModal(true);
    setShowProfileMenu(false);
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

      {/* ================= Layout ================= */}
      <div className="layout">

        {/* Sidebar navigation */}
        <aside className="sidebar">
          <nav>

            {/* Dashboard link */}
            <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              Dashboard
            </NavLink>

            {/* Transaction Reports link */}
            <NavLink to="/transaction-reports" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              Transaction Reports
            </NavLink>

            {/* QR Details link */}
            <NavLink to="/qr-details" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              QR Details
            </NavLink>

            {/* Language Update link */}
            <NavLink to="/language-update" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              Language Update
            </NavLink>

            {/* Help & Support link */}
            <NavLink to="/help-support" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              Help & Support
            </NavLink>

          </nav>
        </aside>

        {/* ================= Main Content ================= */}
        <main className="help-main">

          {/* Header section */}
          <div className="help-header">
            <h2>Help & Support</h2>

            {/* Button to open Raise Ticket modal */}
            <button
              className="raise-ticket-btn"
              onClick={() => setShowRaiseTicketModal(true)}
            >
              Raise a ticket
            </button>
          </div>

          {/* Filter section */}
          <div className="help-filter-box">
            <div className="help-filter-row">

              {/* Start Date filter */}
              <div className="filter-field">
                <label>Start Date</label>
                <input type="text" placeholder="Select Date" />
              </div>

              {/* End Date filter */}
              <div className="filter-field">
                <label>End Date</label>
                <input type="text" placeholder="Select Date" />
              </div>

              {/* Ticket Status filter */}
              <div className="filter-field">
                <label>Ticket Status</label>
                <select>
                  <option>Select Ticket Status</option>
                  <option>Pending</option>
                  <option>Unresolved</option>
                  <option>Resolved</option>
                </select>
              </div>

              {/* Submit button */}
              <button className="submit-btn">Submit</button>
            </div>
          </div>

          {/* ================= Table Section ================= */}
          <div className="help-table-box">

            {/* Search input */}
            <div className="search-row">
              <input type="text" placeholder="Enter Username" className="search-input" />
            </div>

            {/* Tickets table */}
            <table className="support-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Raised On</th>
                  <th>Number</th>
                  <th>Operation</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {/* Loop through ticket data */}
                {ticketData.map((ticket, index) => (
                  <tr key={index}>
                    <td>{ticket.id}</td>
                    <td>{ticket.raisedOn}</td>
                    <td>{ticket.number}</td>
                    <td>{ticket.operation}</td>

                    {/* Status badge */}
                    <td>
                      <span className={`status-badge ${ticket.status.toLowerCase()}`}>
                        {ticket.status}
                      </span>
                    </td>

                    {/* Action button */}
                    <td>
                      <button
                        className="view-link-btn"
                        onClick={() => navigate("/ticket-details")}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* ================= Pagination ================= */}
            <div className="pagination-bar">

              {/* Left side controls */}
              <div className="pagination-left">
                <span>Row per page</span>
                <select>
                  <option>10</option>
                </select>
                <span>Go to</span>
                <input type="text" value="9" readOnly />
              </div>

              {/* Right side page numbers */}
              <div className="pagination-right">
                <button>{"<"}</button>
                <button>1</button>
                <span>...</span>
                <button>4</button>
                <button>5</button>
                <button className="active-page">6</button>
                <button>7</button>
                <button>8</button>
                <span>...</span>
                <button>50</button>
                <button>{">"}</button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ================= Raise Ticket Modal ================= */}
      {showRaiseTicketModal && (
        <RaiseTicketModal onClose={() => setShowRaiseTicketModal(false)} />
      )}

      {/* ================= Profile Modal ================= */}
      {showProfileModal && (
        <ProfileDetails onClose={() => setShowProfileModal(false)} />
      )}

    </div>
  );
}