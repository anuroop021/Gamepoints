import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      const data = await login(form);
      const fallback = data.user.role === "owner" ? "/owner" : data.user.role === "admin" ? "/admin" : "/player";
      navigate(location.state?.from?.pathname || fallback, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl rounded-[32px] bg-white p-8 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Welcome back</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Log in to Gamepoints</h1>
      <p className="mt-3 text-sm text-ink/70">Use your player, owner, or admin account to continue.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input type="email" required value={form.email} onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))} placeholder="Email address" className="w-full rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <input type="password" required value={form.password} onChange={(e) => setForm((current) => ({ ...current, password: e.target.value }))} placeholder="Password" className="w-full rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        {error && <p className="text-sm font-medium text-rose-600">{error}</p>}
        <button type="submit" disabled={loading} className="w-full rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/70">
        New here? <Link to="/signup" className="font-semibold text-brand-700">Create an account</Link>
      </p>
    </section>
  );
};

export default LoginPage;
