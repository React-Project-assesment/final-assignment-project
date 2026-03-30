// TransactionReports component: list and filter transaction records.
// - supports filter options, date range, pagination, and search by transaction ID.
// - shows a chart summary and toggles profile modal.
import { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./TransactionReports.css";
import ProfileDetails from "../profileDetailsComponents/ProfileDetails";

const demoTransactions = [
  {
    id: 1,
    transactionId: "e1b18f1f4a4563898",
    amount: "10,000",
    date: "24/02/2026, 12:23 PM",
    status: "Received",
  },
  {
    id: 2,
    transactionId: "e1b18f1f4a4563898",
    amount: "10,000",
    date: "24/02/2026, 12:23 PM",
    status: "Received",
  },
  {
    id: 3,
    transactionId: "e1b18f1f4a4563898",
    amount: "10,000",
    date: "24/02/2026, 12:23 PM",
    status: "Received",
  },
  {
    id: 4,
    transactionId: "e1b18f1f4a4563898",
    amount: "10,000",
    date: "24/02/2026, 12:23 PM",
    status: "Received",
  },
];

export default function TransactionReports() {
  const navigate = useNavigate();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [filterType, setFilterType] = useState("monthly");
  const [monthlyOption, setMonthlyOption] = useState("Last 3 Month Report");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchText, setSearchText] = useState("");
  const [transactions, setTransactions] = useState(demoTransactions);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(6);
  const [goToPage, setGoToPage] = useState("9");

  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

const handleViewProfile = () => {
  setShowProfileModal(true);
  setShowProfileMenu(false);
};

  const handleSubmit = () => {
    // Demo only
    setTransactions(demoTransactions);

    // API part commented for now
    /*
    fetch("http://localhost:8080/api/transactions")
      .then((res) => res.json())
      .then((data) => setTransactions(data))
      .catch((err) => console.error(err));
    */
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) =>
      item.transactionId.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [transactions, searchText]);

  const paginatedTransactions = filteredTransactions.slice(0, rowsPerPage);

  return (
    <div className="tr-page">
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

        <main className="tr-main">
          <h2 className="page-title">Transaction Reports</h2>

          <div className="filter-card">
            <p className="filter-title">Select a Report Filter</p>

            <div className="radio-row">
              <label>
                <input
                  type="radio"
                  name="reportFilter"
                  checked={filterType === "today"}
                  onChange={() => setFilterType("today")}
                />
                Today
              </label>

              <label>
                <input
                  type="radio"
                  name="reportFilter"
                  checked={filterType === "monthly"}
                  onChange={() => setFilterType("monthly")}
                />
                Monthly
              </label>

              <label>
                <input
                  type="radio"
                  name="reportFilter"
                  checked={filterType === "custom"}
                  onChange={() => setFilterType("custom")}
                />
                Custom Range
              </label>
            </div>

            {filterType === "monthly" && (
              <div className="submit-row">
                <div className="field-group monthly-field">
                  <label>Monthly</label>
                  <select
                    value={monthlyOption}
                    onChange={(e) => setMonthlyOption(e.target.value)}
                  >
                    <option>Last 3 Month Report</option>
                    <option>Last 6 Month Report</option>
                    <option>Last 12 Month Report</option>
                  </select>
                </div>

                <button className="submit-btn" onClick={handleSubmit}>
                  Submit
                </button>
              </div>
            )}

            {filterType === "today" && (
              <div className="submit-row">
                <button className="submit-btn" onClick={handleSubmit}>
                  Submit
                </button>
              </div>
            )}

            {filterType === "custom" && (
              <div className="submit-row custom-row">
                <div className="field-group date-field">
                  <label>Start Date</label>
                  <input
                    type="text"
                    placeholder="DD/MM/YYYY"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>

                <div className="field-group date-field">
                  <label>End Date</label>
                  <input
                    type="text"
                    placeholder="DD/MM/YYYY"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>

                <button className="submit-btn" onClick={handleSubmit}>
                  Submit
                </button>
              </div>
            )}
          </div>

          <div className="table-card">
            <div className="table-topbar">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search here..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </div>

              <button className="download-btn">Download All</button>
            </div>

            <table className="report-table">
              <thead>
                <tr>
                  <th>S. No.</th>
                  <th>Transaction ID</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {paginatedTransactions.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.transactionId}</td>
                    <td>{item.amount}</td>
                    <td>{item.date}</td>
                    <td>
                      <span className="status-badge">{item.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

           <div className="pagination-row">
  <div className="pagination-left">
    <div className="rows-per-page-group">
      <span>Row per page</span>
      <select
        value={rowsPerPage}
        onChange={(e) => setRowsPerPage(Number(e.target.value))}
      >
        <option value={2}>2</option>
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={20}>20</option>
      </select>
    </div>

    <div className="goto-group">
      <span>Go to</span>
      <input
        type="text"
        value={goToPage}
        onChange={(e) => setGoToPage(e.target.value)}
      />
    </div>
  </div>

  <div className="pagination-right">
    <button className="page-btn">{"<"}</button>
    <button className="page-btn">1</button>
    <span className="page-dots">...</span>
    <button className="page-btn">4</button>
    <button className="page-btn">5</button>
    <button className="page-btn active-page">6</button>
    <button className="page-btn">7</button>
    <button className="page-btn">8</button>
    <span className="page-dots">...</span>
    <button className="page-btn">50</button>
    <button className="page-btn">{">"}</button>
  </div>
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