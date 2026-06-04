import React, { useState } from "react";
import { createUser } from "../services/apiService";

const INITIAL_FORM = {
  name: "",
  username: "",
  email: "",
  phone: "",
  website: "",
  street: "",
  city: "",
};

const validate = (fields) => {
  const errors = {};

  if (!fields.name.trim()) {
    errors.name = "Full name is required.";
  } else if (fields.name.trim().length < 3) {
    errors.name = "Name must be at least 3 characters.";
  }

  if (!fields.username.trim()) {
    errors.username = "Username is required.";
  } else if (!/^[a-zA-Z0-9_]{3,20}$/.test(fields.username)) {
    errors.username = "3–20 characters, letters/numbers/underscores only.";
  }

  if (!fields.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[\d\s\-+().]{7,20}$/.test(fields.phone)) {
    errors.phone = "Enter a valid phone number.";
  }

  if (fields.website && !/^(https?:\/\/)?([\w-]+\.)+[\w]{2,}(\/\S*)?$/.test(fields.website)) {
    errors.website = "Enter a valid URL (e.g. https://example.com).";
  }

  if (!fields.city.trim()) {
    errors.city = "City is required.";
  }

  return errors;
};

const RegistrationForm = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitState, setSubmitState] = useState("idle");
  const [apiError, setApiError] = useState("");
  const [submittedUser, setSubmittedUser] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allTouched = Object.keys(INITIAL_FORM).reduce(
      (acc, k) => ({ ...acc, [k]: true }),
      {}
    );
    setTouched(allTouched);

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      name: form.name,
      username: form.username,
      email: form.email,
      phone: form.phone,
      website: form.website || undefined,
      address: {
        street: form.street || "N/A",
        city: form.city,
      },
    };

    setSubmitState("loading");
    setApiError("");

    try {
      const result = await createUser(payload);
      setSubmittedUser(result);
      setSubmitState("success");
      setForm(INITIAL_FORM);
      setTouched({});
    } catch (err) {
      setApiError(err.message);
      setSubmitState("error");
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmitState("idle");
    setApiError("");
    setSubmittedUser(null);
  };

  const fieldClass = (name) => {
    if (!touched[name]) return "form-control";
    return errors[name] ? "form-control is-invalid" : "form-control is-valid";
  };

  // Success screen
  if (submitState === "success" && submittedUser) {
    return (
      <div className="card border-0 shadow-lg p-4 text-center success-card">
        <div className="mb-3">
          <span className="success-icon">✓</span>
        </div>
        <h3 className="fw-bold text-success mb-2">Registration Successful!</h3>
        <p className="text-muted mb-4">
          Your account has been confirmed by the server.
        </p>

        <div className="result-box text-start p-3 rounded mb-4">
          <div className="row g-2">
            <div className="col-sm-6">
              <small className="text-muted d-block">Server-assigned ID</small>
              <strong>{submittedUser.id}</strong>
            </div>
            <div className="col-sm-6">
              <small className="text-muted d-block">Name</small>
              <strong>{submittedUser.name}</strong>
            </div>
            <div className="col-sm-6">
              <small className="text-muted d-block">Email</small>
              <strong>{submittedUser.email}</strong>
            </div>
            <div className="col-sm-6">
              <small className="text-muted d-block">Username</small>
              <strong>@{submittedUser.username}</strong>
            </div>
          </div>
        </div>

        <button className="btn btn-primary px-5" onClick={handleReset}>
          Register Another User
        </button>
      </div>
    );
  }

  // Main form
  return (
    <div className="card border-0 shadow-lg p-4">
      <div className="card-header-custom mb-4">
        <h2 className="fw-bold mb-1">Create Account</h2>
        <p className="text-muted mb-0">
          Fill in your details below. All fields marked * are required.
        </p>
      </div>

      {/* API Error Banner */}
      {submitState === "error" && (
        <div className="alert alert-danger d-flex align-items-center gap-2" role="alert">
          <span>⚠️</span>
          <div>
            <strong>Submission failed:</strong> {apiError}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Personal Info */}
        <h6 className="section-label">Personal Information</h6>
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="name"
              className={fieldClass("name")}
              placeholder="e.g. Ramesh Shrestha"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.name && errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="col-md-6">
            <label className="form-label">Username *</label>
            <div className="input-group">
              
              <input
                type="text"
                name="username"
                className={fieldClass("username")}
                placeholder="ramesh_shrestha"
                value={form.username}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.username && errors.username && (
                <div className="invalid-feedback">{errors.username}</div>
              )}
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <h6 className="section-label">Contact Details</h6>
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              name="email"
              className={fieldClass("email")}
              placeholder="ramesh@example.com"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.email && errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="col-md-6">
            <label className="form-label">Phone Number *</label>
            <input
              type="tel"
              name="phone"
              className={fieldClass("phone")}
              placeholder="+977 98XXXXXXXX"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.phone && errors.phone && (
              <div className="invalid-feedback">{errors.phone}</div>
            )}
          </div>

          <div className="col-md-12">
            <label className="form-label">
              Website <span className="text-muted">(optional)</span>
            </label>
            <input
              type="url"
              name="website"
              className={fieldClass("website")}
              placeholder="https://yourwebsite.com"
              value={form.website}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.website && errors.website && (
              <div className="invalid-feedback">{errors.website}</div>
            )}
          </div>
        </div>

        {/* Address */}
        <h6 className="section-label">Address</h6>
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label">
              Street <span className="text-muted">(optional)</span>
            </label>
            <input
              type="text"
              name="street"
              className="form-control"
              placeholder="e.g. Baneshwor Marg"
              value={form.street}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">City *</label>
            <input
              type="text"
              name="city"
              className={fieldClass("city")}
              placeholder="e.g. Kathmandu"
              value={form.city}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.city && errors.city && (
              <div className="invalid-feedback">{errors.city}</div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="d-flex gap-3 justify-content-end">
          <button
            type="button"
            className="btn btn-outline-secondary px-4"
            onClick={handleReset}
            disabled={submitState === "loading"}
          >
            Reset
          </button>
          <button
            type="submit"
            className="btn btn-primary px-5"
            disabled={submitState === "loading"}
          >
            {submitState === "loading" ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" />
                Submitting…
              </>
            ) : (
              "Register →"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
