import React from "react";

function Summary({ data }) {
  return (
    <div className="Step">
      <h2>Step 4: Summary</h2>
      <div className="summary-section">
        {" "}
        <h3>Personal Information</h3>
        <p>
          <strong>Name:</strong> {data.fullName || "Not provided"}
        </p>
        <p>
          <strong>Email:</strong> {data.email || "Not provided"}
        </p>
        <p>
          <strong>Phone:</strong> {data.phone || "Not provided"}
        </p>
      </div>
      <div className="summary-section">
        <h3>Account Details</h3>
        <p>
          <strong>Username:</strong> {data.username || "Not provided"}
        </p>
        <p>
          <strong>Security Question:</strong>{" "}
          {data.securityQuestion || "Not set"}
        </p>
      </div>

      <div className="summary-section">
        <h3>Preferences</h3>
        <p>
          <strong>Newsletter:</strong>{" "}
          {data.newsletter ? "Subscribed" : "Not subscribed"}
        </p>
        <p>
          <strong>Theme:</strong> {data.theme}
        </p>
        <p>
          <strong>Notifications:</strong>{" "}
          {data.notifications ? "Enabled" : "Disabled"}
        </p>
      </div>
      <div className="note">
        <p>Review your information. Click "Submit" to complete registration.</p>
      </div>
    </div>
  );
}

export default Summary;
