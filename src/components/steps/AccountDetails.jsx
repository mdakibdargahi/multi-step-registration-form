import React from "react";

function AccountDetails({ data, updateData ,errors}) {
  const handleChange = (e) => {
    updateData(e.target.name, e.target.value);
  };
  return (
    <div className="step">
      <div className="form-group">
        <label>Username:</label>
        <input
          type="text"
          name="username"
          value={data.username}
          onChange={handleChange}
          placeholder="Choose a username..."
        />
        {errors.username && (
          <span className="error-message">{errors.username}</span>
        )}
      </div>
      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          name="password"
          value={data.password}
          onChange={handleChange}
          placeholder="Create a password..."
        />
        {errors.password && (
          <span className="error-message">{errors.password}</span>
        )}
      </div>
      <div className="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={data.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
        />
        {errors.confirmPassword && (
          <span className="error-message">{errors.confirmPassword}</span>
        )}
      </div>
      {/* do state management */}
      <div className="form-group">
        <label>Security Question</label>
        <select
          name="securityQuestion"
          value={data.securityQuestion}
          onChange={handleChange}
        >
          <option value="">Select a security question</option>
          <option value="What is your mother's maiden name?">
            What is your mother's maiden name?
          </option>
          <option value="What was your first pet's name?">
            What was your first pet's name?
          </option>
          <option value="What city were you born in?">
            What city were you born in?
          </option>
        </select>
        <input
          type="text"
          name="securityAnswer"
          value={data.securityAnswer}
          onChange={handleChange}
          placeholder="Your answer"
        />
        {errors.securityAnswer && (
          <span className="error-message">{errors.securityAnswer}</span>
        )}
      </div>
    </div>
  );
}

export default AccountDetails;
