import React, { useState } from "react";

export default function App() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    countryCode: "",
    phone: "",
    country: "",
    city: "",
    pan: "",
    aadhaar: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [canSubmit, setCanSubmit] = useState(false);

  const handleChange = (e) => {
    const newValues = { ...values, [e.target.name]: e.target.value };
    setValues(newValues);
    validate(newValues);
  };

  const validate = (vals) => {
    const newErrors = {};
    for (const key in vals) {
      if (!vals[key].trim()) newErrors[key] = "Required";
    }
    setErrors(newErrors);
    setCanSubmit(Object.keys(newErrors).length === 0);
  };

  const handleSubmit = (e) => {
    if (!canSubmit) e.preventDefault();
    localStorage.setItem("formData", JSON.stringify(values));
  };

  return (
    <div style={{ padding: 20, maxWidth: 450, margin: "auto" }}>
      <h2>React Form</h2>

      <form action="summary.html" method="GET" onSubmit={handleSubmit}>

        {Object.keys(values).map((field) => (
          <div key={field} style={{ marginBottom: 15 }}>
            <label>{field.toUpperCase()}</label>

            {field === "password" ? (
              <div style={{ display: "flex" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  style={{ flex: 1, padding: 8, borderColor: errors[field] ? "red" : "#aaa" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ marginLeft: 8 }}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            ) : (
              <input
                type="text"
                name={field}
                value={values[field]}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: 8,
                  borderColor: errors[field] ? "red" : "#aaa"
                }}
              />
            )}

            {errors[field] && (
              <div style={{ color: "red", fontSize: 12 }}>{errors[field]}</div>
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={!canSubmit}
          style={{
            width: "100%",
            padding: 10,
            background: canSubmit ? "#007bff" : "#999",
            color: "white",
            border: "none",
            cursor: canSubmit ? "pointer" : "not-allowed"
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}