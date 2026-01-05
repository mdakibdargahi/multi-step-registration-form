import React from "react";

function Preferences({ data, updateData }) {
  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    updateData(name, type === "checkbox" ? checked : value);
  };
  return (
    <div className="step">
      <h2>Step 3: Preferences</h2>
      <div className="form-group checkbox">
        {" "}
        <label>
          <input
            type="checkbox"
            name="newsletter"
            checked={data.newsletter}
            onChange={handleChange}
          />
          Subscribe to newsletter
        </label>
      </div>
      <div className="form-group">
        <label>Theme Preference</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="theme"
              value="light"
              checked={data.theme === "light"}
              onChange={handleChange}
            />
            Light
          </label>
          <label>
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={data.theme === "dark"}
              onChange={handleChange}
            />
            Dark
          </label>
          <label>
            <input
              type="radio"
              name="theme"
              value="auto"
              checked={data.theme === "auto"}
              onChange={handleChange}
            />
            System Default
          </label>
        </div>
      </div>
      <div className="form-group checkbox">
        <label>
          {" "}
          <input
            type="checkbox"
            name="notifications"
            checked={data.notifications}
            onChange={handleChange}
          />{" "}
          Enable notifications
        </label>
      </div>
    </div>
  );
}

export default Preferences;
