// TicketDetails component: displays chat history for a support ticket and allows replies.
// - includes loading older messages, reply input and message scroll behavior.
// - also supports profile menu and logout navigation.
import React, { useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./TicketDetails.css";
import ProfileDetails from "../profileDetailsComponents/ProfileDetails";

const initialVisibleMessages = [
  {
    id: 3,
    initials: "PM",
    name: "Program Manager",
    date: "01 Mar, 2024 04:22 PM",
    message:
      "Hello Support Team, I hope this message finds you well. I recently found out that my account, GamingMaster123, has been banned and I believe this might be a mistake. Could you please provide me with the details of the ban and guide me on how I can appeal this decision? Thanks.",
  },
  {
    id: 4,
    initials: "ST",
    name: "Support Team",
    date: "02 Mar, 2024 10:12 AM",
    message:
      "Hi Shubham, thank you for reaching out. We understand your concern regarding the ban. After reviewing your account, we found that it was banned due to violations of our community guidelines, specifically regarding the use of third-party software to alter game dynamics. Please let us know if you have any information that might help us reassess your case.",
  },
];

const olderMessages = [
  {
    id: 1,
    initials: "PM",
    name: "Program Manager",
    date: "28 Feb, 2024 11:10 AM",
    message:
      "I wanted to follow up regarding the issue with my account. Please let me know if there is any update from your side.",
  },
  {
    id: 2,
    initials: "ST",
    name: "Support Team",
    date: "28 Feb, 2024 01:35 PM",
    message:
      "We have received your request and our team is reviewing the case. We will share an update soon.",
  },
];

export default function TicketDetails() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [reply, setReply] = useState("");
  const [showOlderMessages, setShowOlderMessages] = useState(false);
  const [messages, setMessages] = useState(initialVisibleMessages);

  const navigate = useNavigate();
  const olderSectionRef = useRef(null);
  const latestMessageRef = useRef(null);

  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  const handleShowOlderMessages = () => {
    if (!showOlderMessages) {
      const updatedMessages = [...olderMessages, ...messages];
      setMessages(updatedMessages);
      setShowOlderMessages(true);

      setTimeout(() => {
        olderSectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 200);
    }
  };

  const handleSendReply = () => {
    if (!reply.trim()) return;

    const now = new Date();
    const formattedDate = now.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const newMessage = {
      id: Date.now(),
      initials: "SB",
      name: "Stebin Ben",
      date: formattedDate,
      message: reply.trim(),
      isOwnMessage: true,
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setReply("");

    setTimeout(() => {
      latestMessageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }, 100);
  };

  const handleReplyKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendReply();
    }
  };

  const handleViewProfile = () => {
  setShowProfileModal(true);
  setShowProfileMenu(false);
};

  return (
    <div className="dashboard-wrapper">
      <div className="topbar">
        <div className="topbar-left">
          <img
            src="/logo.png"
            alt="Central Bank of India"
            className="top-logo"
          />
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

        <main className="ticket-details-main">
          <div className="ticket-page-header">
            <h2>Help & Support</h2>
          </div>

          <div className="ticket-summary-card">
            <div className="ticket-summary-top">
              <p className="ticket-id">
                <strong>Ticket ID:</strong> #352355
              </p>
              <button className="reopen-btn">Reopen</button>
            </div>

            <div className="ticket-summary-grid">
              <div className="ticket-info-block">
                <p className="label">Reason Type</p>
                <p className="value">Transaction...</p>

                <p className="label space-top">Raised Date</p>
                <p className="value">01 Mar, 2024</p>
              </div>

              <div className="ticket-info-block bordered">
                <p className="label">Transaction ID</p>
                <p className="value">21638763981273921</p>

                <p className="label space-top">Status</p>
                <p className="value status-open">Open</p>
              </div>

              <div className="ticket-info-block bordered">
                <p className="label">Description</p>
                <p className="value description-text">
                  The user "ReviewUser101" is requesting a review of their ban,
                  citing new evidence that was not considered during the initial
                  investigation. They believe this evidence will demonstrate
                  their...
                </p>
              </div>
            </div>
          </div>

          <div className="ticket-messages-card">
            <h3>Messages</h3>

            {!showOlderMessages && (
              <div className="older-messages-wrap">
                <button
                  className="older-messages-btn"
                  onClick={handleShowOlderMessages}
                >
                  ↑ Show Older Messages
                </button>
              </div>
            )}

            <div className="messages-list">
              {messages.map((item, index) => {
                const isLast = index === messages.length - 1;
                const isOlderStart =
                  showOlderMessages && index === 0;

                return (
                  <div
                    className={`message-item ${
                      item.isOwnMessage ? "own-message" : ""
                    }`}
                    key={item.id}
                    ref={
                      isOlderStart
                        ? olderSectionRef
                        : isLast
                        ? latestMessageRef
                        : null
                    }
                  >
                    <div className="message-avatar">{item.initials}</div>

                    <div className="message-content">
                      <div className="message-header">
                        <h4>{item.name}</h4>
                        <span>{item.date}</span>
                      </div>
                      <p>{item.message}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="reply-container">
            <div className="reply-avatar">👤</div>

            <input
              type="text"
              placeholder="Reply here..."
              className="reply-input"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={handleReplyKeyDown}
            />

            <button className="reply-send-btn" onClick={handleSendReply}>
              ➤
            </button>
          </div>
          </div>
        </main>
      </div>

        {showProfileModal && (
  <ProfileDetails onClose={() => setShowProfileModal(false)} />
)}
    </div>
  );
}