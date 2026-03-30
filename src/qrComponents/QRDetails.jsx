// QRDetails component: manages static and dynamic QR generation and countdown timer.
// - static QR shows a fixed QR code.
// - dynamic QR requires amount input, generates time-bound QR, and auto-expire after 90 seconds.
// - includes profile modal and logout navigation.
import { useState } from "react";
import { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./QRDetails.css";
import ProfileDetails from "../profileDetailsComponents/ProfileDetails";


export default function QRDetails() {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [qrType, setQrType] = useState("static");
  const [showQrCard, setShowQrCard] = useState(true);
  const [amount, setAmount] = useState("");
  const [showDynamicQR, setShowDynamicQR] = useState(false);
  const [timeLeft, setTimeLeft] = useState(90); // 1 min 30 sec
  const [timerActive, setTimerActive] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

const formatTime = (seconds) => {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}:${sec < 10 ? "0" : ""}${sec}`;
};

  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

 const handleViewProfile = () => {
  setShowProfileModal(true);
  setShowProfileMenu(false);
};

  const handleSubmit = () => {
    if (qrType === "static") {
      setShowQrCard(true);
      setShowDynamicQR(false);
    } else {
      setShowQrCard(false);
      setShowDynamicQR(false);
    }
  };

  const handleGenerateQR = () => {
  if (!amount) {
    alert("Please enter amount");
    return;
  }

  setShowDynamicQR(true);
  setTimeLeft(90);       // reset timer
  setTimerActive(true);  // start countdown
};

  const handleDownload = () => {
    alert("Download QR clicked");
  };

  useEffect(() => {
  if (!timerActive) return;

  const timer = setInterval(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(timer);
        setShowDynamicQR(false);  // ❌ remove QR
        setTimerActive(false);
        return 0;
      }
      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [timerActive]);

  return (
    <div className="qr-page">
      <div className="topbar">
        <div className="topbar-left">
          <img
            src="/logo.png"
            alt="Central Bank of India"
            className="top-logo"
          />
          <div className="menu-icon">☰</div>
        </div>

        <div className="user-menu-wrapper">
          <div
            className="user-badge clickable"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="avatar">SB</div>
            <span>Stebin Ben</span>
          </div>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <button className="dropdown-item" onClick={handleViewProfile}>
                View Profile
              </button>
              <button className="dropdown-item logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="layout">
        <aside className="sidebar">
          <nav>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/transaction-reports"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              Transaction Reports
            </NavLink>

            <NavLink
              to="/qr-details"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              QR Details
            </NavLink>

            <NavLink
              to="/language-update"
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              Language Update
            </NavLink>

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

        <main className="qr-main">
          <h2 className="page-title">QR Details</h2>

          <div className="qr-filter-card">
            <p className="filter-title">Select The Type of QR</p>

            <div className="qr-filter-row">
              <div className="radio-row">
                <label>
                  <input
                    type="radio"
                    name="qrType"
                    checked={qrType === "static"}
                    onChange={() => {
                      setQrType("static");
                      setShowDynamicQR(false);
                      setShowQrCard(true);
                      setAmount("");
                    }}
                  />
                  Static
                </label>

                <label>
                  <input
                    type="radio"
                    name="qrType"
                    checked={qrType === "dynamic"}
                    onChange={() => {
                      setQrType("dynamic");
                      setShowDynamicQR(false);
                      setShowQrCard(false);
                    }}
                  />
                  Dynamic
                </label>
              </div>

              {qrType === "static" && (
                <button className="submit-btn" onClick={handleSubmit}>
                  Submit
                </button>
              )}
            </div>

            {qrType === "dynamic" && (
              <div className="dynamic-section">
                <p className="dynamic-note">
                  Enter an amount to instantly generate your dynamic QR code
                </p>

                <div className="dynamic-row">
                  <div className="field-group">
                    <label>Amount to be collected</label>
                    <input
                      type="text"
                      placeholder="Enter the amount to be collected"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </div>

                  <button className="submit-btn" onClick={handleGenerateQR}>
                    Generate QR
                  </button>
                </div>
              </div>
            )}
          </div>

          {qrType === "static" && showQrCard && (
            <div className="qr-display-card">
              <p className="qr-card-title">Select The Type of QR</p>

              <div className="mock-qr-card">
                <div className="mock-qr-header">
                  <img
                    src="/logo.png"
                    alt="Bank Logo"
                    className="mock-bank-logo"
                  />
                </div>

                <div className="mock-qr-name">KRIPA SINDHU PARIDA</div>
                <div className="mock-qr-subtitle">Scan &amp; Pay</div>

                <div className="mock-qr-box">
                  <div className="mock-qr-pattern">
                    {[...Array(144)].map((_, index) => (
                      <span
                        key={index}
                        className={`qr-pixel ${
                          Math.random() > 0.5 ? "filled" : ""
                        }`}
                      ></span>
                    ))}
                  </div>
                </div>

                <div className="mock-upi-id">
                  UPI ID: 20260602000094@serverusrqrbcbin
                </div>

                <div className="mock-upi-logos">
                  <span>BHIM</span>
                  <span>UPI</span>
                </div>

                <div className="mock-payment-apps">
                  <span>CRED</span>
                  <span>PhonePe</span>
                  <span>GPay</span>
                  <span>navi</span>
                  <span>paytm</span>
                </div>
              </div>

              <button className="download-btn" onClick={handleDownload}>
                Download QR
              </button>
            </div>
          )}

          {qrType === "dynamic" && showDynamicQR && (
            <div className="qr-display-card">
              <p className="amount-title">Amount to be Collected</p>
              <p className="amount-value">₹ {amount}</p>

              <div className="mock-qr-card">
                <div className="mock-qr-header">
                  <img
                    src="/logo.png"
                    alt="Bank Logo"
                    className="mock-bank-logo"
                  />
                </div>

                <div className="mock-qr-name">KRIPA SINDHU PARIDA</div>
                <div className="mock-qr-subtitle">Scan &amp; Pay</div>

                <div className="mock-qr-box">
                  <div className="mock-qr-pattern">
                    {[...Array(144)].map((_, index) => (
                      <span
                        key={index}
                        className={`qr-pixel ${
                          Math.random() > 0.5 ? "filled" : ""
                        }`}
                      ></span>
                    ))}
                  </div>
                </div>

                <div className="mock-upi-id">
                  UPI ID: 20260602000094@serverusrqrbcbin
                </div>

                <div className="mock-upi-logos">
                  <span>BHIM</span>
                  <span>UPI</span>
                </div>

                <div className="mock-payment-apps">
                  <span>CRED</span>
                  <span>PhonePe</span>
                  <span>GPay</span>
                  <span>navi</span>
                  <span>paytm</span>
                </div>
              </div>

              <p className="valid-text">Valid till: {formatTime(timeLeft)}</p>
            </div>
          )}
        </main>
      </div>
        {showProfileModal && (
        <ProfileDetails onClose={() => setShowProfileModal(false)} />
      )}
    </div>
  );
}