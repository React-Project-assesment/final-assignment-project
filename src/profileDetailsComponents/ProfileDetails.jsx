// Import React (optional in newer versions but kept for compatibility)
import React from "react";

// Import CSS for styling the profile modal
import "./ProfileDetails.css";

// Define ProfileDetails component and receive onClose function as prop
export default function ProfileDetails({ onClose }) {
  return (
    // Overlay background for modal
    <div className="profile-modal-overlay">

      {/* Main modal container */}
      <div className="profile-modal">

        {/* Modal title */}
        <h3>View Profile Details</h3>

        {/* ================= Basic Information Section ================= */}
        <div className="profile-section">

          {/* Section heading */}
          <h4>Basic Information</h4>

          {/* Row for Name */}
          <div className="profile-row">
            <span>Name</span>
            <span>Stebin Ben</span>
          </div>

          {/* Row for Phone */}
          <div className="profile-row">
            <span>Phone</span>
            <span>+91 9398239231</span>
          </div>
        </div>

        {/* ================= Device Information Section ================= */}
        <div className="profile-section">

          {/* Section heading */}
          <h4>Device Information</h4>

          {/* Device Serial Number */}
          <div className="profile-row">
            <span>Device Serial Number</span>
            <span>456954659876857</span>
          </div>

          {/* Linked Account Number */}
          <div className="profile-row">
            <span>Linked Account Number</span>
            <span>XXXXXX6857</span>
          </div>

          {/* UPI ID */}
          <div className="profile-row">
            <span>UPI ID</span>
            <span>rudransh.panigrahi@cbin</span>
          </div>

          {/* IFSC Code */}
          <div className="profile-row">
            <span>IFSC Code</span>
            <span>CBI0283896</span>
          </div>

          {/* Device Model Name */}
          <div className="profile-row">
            <span>Device Model Name</span>
            <span>Morefun ET389</span>
          </div>

          {/* Device Mobile Number */}
          <div className="profile-row">
            <span>Device Mobile Number</span>
            <span>+91 9398239231</span>
          </div>

          {/* Network Type */}
          <div className="profile-row">
            <span>Network Type</span>
            <span>BSNL</span>
          </div>

          {/* Device Status */}
          <div className="profile-row">
            <span>Device Status</span>
            <span>Active</span>
          </div>

          {/* Battery Percentage */}
          <div className="profile-row">
            <span>Battery Percentage</span>
            <span>60%</span>
          </div>

          {/* Network Strength */}
          <div className="profile-row">
            <span>Network Strength</span>
            <span>Strong</span>
          </div>
        </div>

        {/* ================= Footer Section ================= */}
        <div className="profile-footer">

          {/* Close button to trigger onClose function */}
          <button className="close-btn" onClick={onClose}>
            Close
          </button>

        </div>
      </div>
    </div>
  );
}