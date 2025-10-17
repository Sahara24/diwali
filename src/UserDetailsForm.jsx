import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDetailsForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    hasPet: false,
    petName: "",
  });
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const requiredFields = [
    "fullName",
    "email",
    "phone",
    "addressLine1",
    "city",
    "state",
    "postalCode",
    "country",
  ];

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleBlur = e => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  // Prefill from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("diwali_user_details");
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData(prev => ({ ...prev, ...parsed }));
      }
    } catch {}
  }, []);

  const isEmpty = value => !value || value.trim() === "";
  const isEmail = value => /.+@.+\..+/.test(value);
  const isPhone = value => /^[0-9+()\-\s]{7,}$/.test(value);

  const fieldError = (name, value) => {
    if (!requiredFields.includes(name)) return "";
    if (isEmpty(value)) return "This field is required";
    if (name === "email" && !isEmail(value)) return "Enter a valid email";
    if (name === "phone" && !isPhone(value)) return "Enter a valid phone";
    return "";
  };

  const dynamicRequired = formData.hasPet ? ["petName"] : [];
  const allRequired = [...requiredFields, ...dynamicRequired];
  const allValid = allRequired.every(f => fieldError(f, formData[f]) === "");

  const handleSubmit = async e => {
    e.preventDefault();
    // Mark all required fields as touched
    const newTouched = { ...touched };
    requiredFields.forEach(f => {
      newTouched[f] = true;
    });
    if (formData.hasPet) newTouched.petName = true;
    setTouched(newTouched);
    if (!allValid) return;

    try {
      setSubmitting(true);
      const webappUrl = import.meta.env.VITE_WEBAPP_URL;
      console.log({ webappUrl });
      if (!webappUrl) {
        throw new Error("Webapp URL not configured");
      }

      await fetch(webappUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          submitted_at: new Date().toISOString(),
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address_line1: formData.addressLine1,
          address_line2: formData.addressLine2,
          city: formData.city,
          state: formData.state,
          postal_code: formData.postalCode,
          country: formData.country,
          has_pet: formData.hasPet,
          pet_name: formData.petName,
          ip_address: "", // Will be captured by server
          user_agent: navigator.userAgent,
        }),
      });

      // Opaque response with no-cors; assume success
      try {
        localStorage.setItem("diwali_user_details", JSON.stringify(formData));
      } catch {}
      alert("Details submitted successfully! Wishing you a Happy Diwali! 🎁🪔");
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "",
        hasPet: false,
        petName: "",
      });
      setTouched({});
      navigate("/quiz");
    } catch (error) {
      console.error("Submission error:", error);
      alert("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-alert">
        Before the quiz, please fill in the details below to proceed.
      </div>
      <div className="form-header">
        <h2 className="form-title">Delivery Details</h2>
        <p className="form-note">
          Please provide accurate information. These details will be used to
          send your Diwali gift. If the details are incorrect, you might miss
          it.
        </p>
      </div>
      <form className="details-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="fullName">Full name*</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Priya Sharma"
              required
            />
            {touched.fullName && (
              <span className="error-text">
                {fieldError("fullName", formData.fullName)}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="email">Email*</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., priya@example.com"
              required
            />
            {touched.email && (
              <span className="error-text">
                {fieldError("email", formData.email)}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone*</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., +91 98765 43210"
              required
            />
            {touched.phone && (
              <span className="error-text">
                {fieldError("phone", formData.phone)}
              </span>
            )}
          </div>

          <div className="form-field span-2">
            <label htmlFor="addressLine1">Address line 1*</label>
            <input
              id="addressLine1"
              name="addressLine1"
              type="text"
              value={formData.addressLine1}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="House/Flat, Street"
              required
            />
            {touched.addressLine1 && (
              <span className="error-text">
                {fieldError("addressLine1", formData.addressLine1)}
              </span>
            )}
          </div>

          <div className="form-field span-2">
            <label htmlFor="addressLine2">Address line 2</label>
            <input
              id="addressLine2"
              name="addressLine2"
              type="text"
              value={formData.addressLine2}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Landmark, Area"
            />
          </div>

          <div className="form-field">
            <label htmlFor="city">City*</label>
            <input
              id="city"
              name="city"
              type="text"
              value={formData.city}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Pune"
              required
            />
            {touched.city && (
              <span className="error-text">
                {fieldError("city", formData.city)}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="state">State*</label>
            <input
              id="state"
              name="state"
              type="text"
              value={formData.state}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Maharashtra"
              required
            />
            {touched.state && (
              <span className="error-text">
                {fieldError("state", formData.state)}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="postalCode">Postal code*</label>
            <input
              id="postalCode"
              name="postalCode"
              type="text"
              value={formData.postalCode}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., 411001"
              required
            />
            {touched.postalCode && (
              <span className="error-text">
                {fieldError("postalCode", formData.postalCode)}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="country">Country*</label>
            <input
              id="country"
              name="country"
              type="text"
              value={formData.country}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., India"
              required
            />
            {touched.country && (
              <span className="error-text">
                {fieldError("country", formData.country)}
              </span>
            )}
          </div>

          <div className="form-field span-2">
            <label htmlFor="hasPet">Do you have a pet?</label>
            <label className="switch" htmlFor="hasPet">
              <input
                id="hasPet"
                name="hasPet"
                type="checkbox"
                className="switch-input"
                checked={formData.hasPet}
                onChange={handleChange}
              />
              <span className="switch-track">
                <span className="switch-thumb"></span>
              </span>
              <span className={`switch-text ${formData.hasPet ? "on" : "off"}`}>
                {formData.hasPet ? "Yes" : "No"}
              </span>
            </label>
          </div>

          {formData.hasPet && (
            <div className="form-field span-2">
              <label htmlFor="petName">Pet name*</label>
              <input
                id="petName"
                name="petName"
                type="text"
                value={formData.petName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g., Bruno"
                required
              />
              {touched.petName && (
                <span className="error-text">
                  {fieldError("petName", formData.petName)}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="form-actions">
          <button className="cta-button" type="submit" disabled={!allValid || submitting}>
            {submitting ? "Submitting..." : "Submit details and start quiz"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default UserDetailsForm;
