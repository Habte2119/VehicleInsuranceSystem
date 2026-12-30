


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api from "../lib/axios";
import ThemeToggle from "../components/ThemeToggle";
import AbayLogo from "../components/AbayLogo";

const PASSWORD_CHECKS = [
  { id: "len", label: "At least 8 characters", test: (pw) => pw.length >= 8 },
  { id: "upper", label: "One uppercase letter (A-Z)", test: (pw) => /[A-Z]/.test(pw) },
  { id: "lower", label: "One lowercase letter (a-z)", test: (pw) => /[a-z]/.test(pw) },
  { id: "num", label: "One number (0-9)", test: (pw) => /[0-9]/.test(pw) },
  { id: "special", label: "One special character (!@#$%...)", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const checkResults = PASSWORD_CHECKS.map((rule) => ({
    ...rule,
    passed: rule.test(form.password),
  }));
  const strengthScore = checkResults.filter((rule) => rule.passed).length;
  const isStrongPassword = strengthScore === PASSWORD_CHECKS.length;
  const strengthMeta =
    strengthScore <= 2
      ? { label: "Weak", barClass: "bg-rose-500", textClass: "text-rose-600 dark:text-rose-400" }
      : strengthScore === 3
      ? { label: "Fair", barClass: "bg-amber-500", textClass: "text-amber-600 dark:text-amber-400" }
      : strengthScore === 4
      ? { label: "Good", barClass: "bg-blue-500", textClass: "text-blue-600 dark:text-sky-400" }
      : { label: "Strong", barClass: "bg-emerald-500", textClass: "text-emerald-600 dark:text-emerald-400" };

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isStrongPassword) {
      const missing = checkResults
        .filter((rule) => !rule.passed)
        .map((rule) => rule.label.toLowerCase());
      toast.error(`Please create a stronger password: ${missing.join(", ")}.`);
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const { confirmPassword: _confirmPassword, ...signupData } = form;
      void _confirmPassword;
      const response = await api.post("/auth/signup", signupData);

      toast.success(response.data.message || "Account created successfully.");

      navigate("/verify-email", {
        state: { email: form.email.trim() },
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link to="/" className="auth-logo">
          <AbayLogo size="md" subtitle="Share Company • Ethiopia" />
        </Link>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">START YOUR JOURNEY</span>
          <h1>Protection starts here.</h1>
          <p>
            Create your account to organize your vehicle information and
            explore insurance coverage built around your needs.
          </p>

          {/* Vehicle Showcase Image Card */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl dark:shadow-2xl border border-slate-200/80 dark:border-white/10 my-6 group">
            <img
              src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=900"
              alt="Protected Vehicle"
              className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-white font-semibold">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span>Instant Digital Policy Binding</span>
              </div>
              <span className="text-[11px] text-slate-300 font-medium bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                Full Protection
              </span>
            </div>
          </div>

          <div className="auth-benefits">
            <span>✓ One place for your insurance needs</span>
            <span>✓ Convenient vehicle management</span>
            <span>✓ Easy access to your policies and claims</span>
          </div>
        </div>

        <p className="auth-footer-note">
          A simpler way to manage vehicle insurance.
        </p>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <div className="flex items-center justify-between mb-4">
            <Link to="/" className="auth-mobile-logo" style={{ marginBottom: 0 }}>
              <AbayLogo size="sm" />
            </Link>
            <div className="ml-auto">
              <ThemeToggle size="sm" />
            </div>
          </div>

          <div className="auth-heading">
            <span className="auth-eyebrow">CREATE AN ACCOUNT</span>
            <h2>Get started today</h2>
            <p>Enter your details to create your account.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-name-grid">
              <div className="auth-field">
                <label htmlFor="firstName">First name</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={handleChange}
                  autoComplete="given-name"
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="lastName">Last name</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={handleChange}
                  autoComplete="family-name"
                  required
                />
              </div>
            </div>

            <label htmlFor="registerEmail">Email address</label>
            <input
              id="registerEmail"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />

            <label htmlFor="registerPassword">Password</label>
            <div className="auth-password-wrap">
              <input
                id="registerPassword"
                name="password"
                placeholder="Create a password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                required
              />
              <button
                type="button"
                className="auth-show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Live password strength meter & requirements */}
            {form.password.length > 0 && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600 dark:text-slate-300">Password strength</span>
                  <span className={strengthMeta.textClass}>{strengthMeta.label}</span>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {[1, 2, 3, 4, 5].map((bar) => (
                    <div
                      key={bar}
                      className={`h-1.5 rounded-full transition-colors ${
                        bar <= strengthScore
                          ? strengthMeta.barClass
                          : "bg-slate-200 dark:bg-slate-700"
                      }`}
                    />
                  ))}
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-0.5 text-[11px]">
                  {checkResults.map((rule) => (
                    <li
                      key={rule.id}
                      className={`flex items-center gap-1.5 font-medium ${
                        rule.passed
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      <span>{rule.passed ? "✓" : "○"}</span>
                      <span>{rule.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password again"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
            {form.confirmPassword.length > 0 && (
              <p
                className={`text-[11px] font-semibold -mt-1 ${
                  form.password === form.confirmPassword
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {form.password === form.confirmPassword
                  ? "✓ Passwords match"
                  : "✕ Passwords do not match"}
              </p>
            )}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
              {!loading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

          <Link to="/" className="auth-back-link">
            ← Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
