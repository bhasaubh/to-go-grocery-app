import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Login() {
  const { user } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorBanner, setErrorBanner] = useState("");

  const errors = useMemo(() => {
    const e = {};
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.password) e.password = "Password is required.";
    return e;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrorBanner("");
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setTouched({ email: true, password: true });

    if (!isValid) return;

    setSubmitting(true);
    try {
      // Simple local check based on your stored user in context
      if (user && user.email === form.email && user.password === form.password) {
        navigate("/", { replace: true });
      } else {
        setErrorBanner("Invalid email or password. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <div className="auth__header">
          <div className="auth__badge">Smart Grocery</div>
          <h2 className="auth__title">Welcome back</h2>
          <p className="auth__subtitle">
            Sign in to continue to price comparisons and your shopping list.
          </p>
        </div>

        {errorBanner ? <div className="alert alert--error">{errorBanner}</div> : null}

        <form className="auth__form" onSubmit={handleSubmit}>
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
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="current-password"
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
            {touched.password && errors.password && <div className="field__error">{errors.password}</div>}
          </div>

          <button className="btn btn--primary" type="submit" disabled={!isValid || submitting}>
            {submitting ? "Signing in..." : "Sign in"}
          </button>

          <div className="auth__footer">
            <p style={{ margin: 0 }}>
              Don&apos;t have an account? <Link className="link" to="/register">Create one</Link>
            </p>
            <p style={{ margin: "8px 0 0 0" }} className="auth__fineprint">
              Tip: use the same email + password you registered with.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
