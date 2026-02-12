import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const initialForm = {
  name: "",
  email: "",
  password: "",
  allergies: "",
  budget: "",
};

function Register() {
  const { setUser } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const errors = useMemo(() => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.password) e.password = "Password is required.";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters.";

    if (form.budget.trim()) {
      const n = Number(form.budget);
      if (Number.isNaN(n) || n < 0) e.budget = "Budget must be a positive number.";
    }
    return e;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      password: true,
      allergies: true,
      budget: true,
    });

    if (!isValid) return;

    setSubmitting(true);
    try {
      // In a real app, you'd call backend API here.
      setUser({
        ...form,
        budget: form.budget ? Number(form.budget) : "",
      });
      navigate("/", { replace: true });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <div className="auth__header">
          <div className="auth__badge">Smart Grocery</div>
          <h2 className="auth__title">Create your account</h2>
          <p className="auth__subtitle">
            Set up your profile to personalize recommendations and track your budget.
          </p>
        </div>

        <form className="auth__form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="field__label" htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              className={`field__input ${touched.name && errors.name ? "field__input--error" : ""}`}
              placeholder="e.g., Alex Sharma"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="name"
            />
            {touched.name && errors.name && <div className="field__error">{errors.name}</div>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className={`field__input ${touched.email && errors.email ? "field__input--error" : ""}`}
              placeholder="e.g., alex@email.com"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="email"
            />
            {touched.email && errors.email && <div className="field__error">{errors.email}</div>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="password">Password</label>

            <div className="field__password">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                className={`field__input ${touched.password && errors.password ? "field__input--error" : ""}`}
                placeholder="Create a strong password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="field__toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {touched.password && errors.password && (
              <div className="field__error">{errors.password}</div>
            )}
            <div className="field__hint">Minimum 6 characters.</div>
          </div>

          <div className="grid">
            <div className="field">
              <label className="field__label" htmlFor="allergies">Allergies / sensitivities</label>
              <input
                id="allergies"
                name="allergies"
                className="field__input"
                placeholder="e.g., peanuts, lactose"
                value={form.allergies}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <div className="field__hint">Optional, helps filter items.</div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="budget">Monthly budget</label>
              <input
                id="budget"
                name="budget"
                inputMode="decimal"
                className={`field__input ${touched.budget && errors.budget ? "field__input--error" : ""}`}
                placeholder="e.g., 200"
                value={form.budget}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.budget && errors.budget && <div className="field__error">{errors.budget}</div>}
              <div className="field__hint">Optional, used for shopping goals.</div>
            </div>
          </div>

          <button
            className="btn btn--primary"
            type="submit"
            disabled={!isValid || submitting}
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>

          <p className="auth__footer">
            Already have an account? <Link className="link" to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
