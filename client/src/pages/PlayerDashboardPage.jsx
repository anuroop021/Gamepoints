import { useEffect, useMemo, useState } from "react";
import BookingCard from "../components/BookingCard";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import api from "../services/api";

const PlayerDashboardPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedbackForm, setFeedbackForm] = useState({ venueId: "", rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await api.get("/bookings/mine");
      setBookings(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const uniqueVenues = useMemo(() => {
    const seen = new Map();
    bookings.forEach((booking) => {
      if (booking.venue?._id && !seen.has(booking.venue._id)) {
        seen.set(booking.venue._id, booking.venue);
      }
    });
    return Array.from(seen.values());
  }, [bookings]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");
      setError("");
      await api.post("/feedback", {
        venueId: feedbackForm.venueId,
        rating: Number(feedbackForm.rating),
        comment: feedbackForm.comment
      });
      setFeedbackForm({ venueId: "", rating: 5, comment: "" });
      setMessage("Feedback submitted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit feedback");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] bg-white p-8 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Player dashboard</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Your bookings and match plans</h1>
        <p className="mt-3 max-w-2xl text-sm text-ink/70">Track confirmed slots and leave quick feedback to help other players choose better venues.</p>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">My bookings</h2>
        </div>
        {loading ? (
          <LoadingState label="Loading your bookings..." />
        ) : error && !bookings.length ? (
          <EmptyState title="Could not load bookings" description={error} />
        ) : bookings.length ? (
          <div className="grid gap-5">{bookings.map((booking) => <BookingCard key={booking._id} booking={booking} />)}</div>
        ) : (
          <EmptyState title="No bookings yet" description="Book a venue from the explore page and it will appear here." />
        )}
      </section>

      <section className="rounded-[32px] bg-white p-6 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Share feedback</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Review a venue you booked</h2>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
          <select value={feedbackForm.venueId} onChange={(e) => setFeedbackForm((current) => ({ ...current, venueId: e.target.value }))} required className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400">
            <option value="">Select a booked venue</option>
            {uniqueVenues.map((venue) => (
              <option key={venue._id} value={venue._id}>{venue.name}</option>
            ))}
          </select>
          <select value={feedbackForm.rating} onChange={(e) => setFeedbackForm((current) => ({ ...current, rating: e.target.value }))} className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400">
            {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} stars</option>)}
          </select>
          <textarea value={feedbackForm.comment} onChange={(e) => setFeedbackForm((current) => ({ ...current, comment: e.target.value }))} required rows="4" placeholder="How was the venue, surface quality, lights, staff, or location?" className="md:col-span-2 rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
          {error && <p className="md:col-span-2 text-sm font-medium text-rose-600">{error}</p>}
          {message && <p className="md:col-span-2 text-sm font-medium text-brand-700">{message}</p>}
          <button type="submit" disabled={submitting} className="rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70">
            {submitting ? "Submitting..." : "Submit feedback"}
          </button>
        </form>
      </section>
    </div>
  );
};

export default PlayerDashboardPage;
