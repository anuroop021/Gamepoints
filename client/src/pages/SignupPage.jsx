import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", role: "player" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      const data = await signup(form);
      navigate(data.user.role === "owner" ? "/owner" : "/player", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-2xl rounded-[32px] bg-white p-8 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Create account</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Start using Gamepoints</h1>
      <p className="mt-3 text-sm text-ink/70">Players can start booking immediately. Owner listings are submitted for admin verification before they go live.</p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 md:grid-cols-2">
        <input required value={form.name} onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))} placeholder="Full name" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <input type="email" required value={form.email} onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))} placeholder="Email address" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <input type="password" required minLength="6" value={form.password} onChange={(e) => setForm((current) => ({ ...current, password: e.target.value }))} placeholder="Password" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <input value={form.phone} onChange={(e) => setForm((current) => ({ ...current, phone: e.target.value }))} placeholder="Phone number" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <div className="md:col-span-2 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => setForm((current) => ({ ...current, role: "player" }))} className={`rounded-2xl border px-4 py-4 text-left transition ${form.role === "player" ? "border-brand-500 bg-brand-50" : "border-emerald-100 bg-sand"}`}>
            <span className="block font-semibold text-ink">Player / User</span>
            <span className="mt-1 block text-sm text-ink/70">Browse, compare, book, and leave feedback.</span>
          </button>
          <button type="button" onClick={() => setForm((current) => ({ ...current, role: "owner" }))} className={`rounded-2xl border px-4 py-4 text-left transition ${form.role === "owner" ? "border-brand-500 bg-brand-50" : "border-emerald-100 bg-sand"}`}>
            <span className="block font-semibold text-ink">Venue owner</span>
            <span className="mt-1 block text-sm text-ink/70">Submit a venue for review, manage listings, and track bookings after approval.</span>
          </button>
        </div>
        {error && <p className="md:col-span-2 text-sm font-medium text-rose-600">{error}</p>}
        <button type="submit" disabled={loading} className="md:col-span-2 rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/70">
        Already registered? <Link to="/login" className="font-semibold text-brand-700">Log in</Link>
      </p>
    </section>
  );
};

export default SignupPage;
