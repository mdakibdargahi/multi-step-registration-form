import React from "react";

function PersonalInfo({ data, updateData, errors }) {
  const handleChange = (e) => {
    updateData(e.target.name, e.target.value);
  };
  return (
    <div className="step">
      <h2>Step 1: Personal Information</h2>
      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={data.fullName}
          onChange={handleChange}
          placeholder="Enter Your Full Name"
        />
        {errors.fullName && <span className="error-message">{errors.fullName}</span>}
      </div>
      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={data.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>
      <div className="form-group">
        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={data.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
        />
        {errors.phone && <span className="error-message">{errors.phone}</span>}
      </div>
    </div>
  );
}

export default PersonalInfo;
