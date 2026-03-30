// Import React and useState hook for managing form state
import React, { useState } from "react";

// Import CSS file for styling the raise ticket modal
import "./RaiseTicketModal.css";

// Define RaiseTicketModal component and receive onClose function as prop
export default function RaiseTicketModal({ onClose }) {
  // State for selected reason
  const [reason, setReason] = useState("");

  // State for transaction ID input
  const [transactionId, setTransactionId] = useState("");

  // State for description textarea
  const [description, setDescription] = useState("");

  // State for selected attachment file
  const [attachment, setAttachment] = useState(null);

  // Handle file selection and store selected file in state
  const handleFileChange = (e) => {
    setAttachment(e.target.files[0]);
  };

  // Handle form submission
  const handleSubmit = () => {
    // Log submitted data in console
    console.log({
      reason,
      transactionId,
      description,
      attachment,
    });

    // Close the modal after submit
    onClose();
  };

  return (
    // Background overlay for modal
    <div className="raise-ticket-overlay">

      {/* Main modal container */}
      <div className="raise-ticket-modal">

        {/* Modal title */}
        <h3>Raise a Query</h3>

        {/* Reason dropdown field */}
        <div className="ticket-form-group">
          <label>Reason</label>
          <select value={reason} onChange={(e) => setReason(e.target.value)}>
            <option value="">Please Select Reason</option>
            <option value="Transaction Failed">Transaction Failed</option>
            <option value="Transaction Pending">Transaction Pending</option>
            <option value="Amount Debited">Amount Debited</option>
          </select>
        </div>

        {/* Transaction ID input field */}
        <div className="ticket-form-group">
          <label>Transaction ID</label>
          <input
            type="text"
            placeholder="Enter the Transaction ID"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
          />
        </div>

        {/* Description textarea field */}
        <div className="ticket-form-group">
          <label>Description</label>
          <textarea
            placeholder="Any additional details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Attachment upload field */}
        <div className="ticket-form-group">
          <label>Attachment</label>
          <label className="attachment-box">
            <input type="file" onChange={handleFileChange} hidden />
            <span>
              📎 {attachment ? attachment.name : "Please Add Attachment"}
            </span>
          </label>
        </div>

        {/* Footer buttons */}
        <div className="ticket-modal-footer">

          {/* Cancel button closes modal */}
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>

          {/* Submit button submits form */}
          <button className="submit-btn" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}