import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import BookingCard from "../components/BookingCard";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import OwnerVenueForm from "../components/OwnerVenueForm";
import api from "../services/api";
import { formatCurrency } from "../utils/formatters";

const statusStyles = {
  approved: "bg-brand-50 text-brand-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-rose-50 text-rose-600"
};

const OwnerDashboardPage = () => {
  const [venues, setVenues] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [editingVenue, setEditingVenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadOwnerData = async () => {
    try {
      setLoading(true);
      setError("");
      const [venueResponse, bookingResponse] = await Promise.all([
        api.get("/venues/owner/mine"),
        api.get("/bookings/owner")
      ]);
      setVenues(venueResponse.data);
      setBookings(bookingResponse.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load owner dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOwnerData();
  }, []);

  const handleSubmitVenue = async (payload) => {
    try {
      setSubmitting(true);
      setError("");
      setMessage("");
      if (editingVenue) {
        await api.put(`/venues/${editingVenue._id}`, payload);
        setEditingVenue(null);
        setMessage("Venue updated and sent back for admin approval.");
      } else {
        await api.post("/venues", payload);
        setMessage("Venue submitted successfully. It will appear publicly after admin approval.");
      }
      await loadOwnerData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save venue");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteVenue = async (venueId) => {
    try {
      setMessage("");
      await api.delete(`/venues/${venueId}`);
      if (editingVenue?._id === venueId) {
        setEditingVenue(null);
      }
      await loadOwnerData();
      setMessage("Venue removed successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete venue");
    }
  };

  return (
    <div className="space-y-8">
      <section className="grid gap-5 md:grid-cols-3">
        <div className="rounded-[30px] bg-white p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.18em] text-ink/50">Total submissions</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink">{venues.length}</h1>
        </div>
        <div className="rounded-[30px] bg-white p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.18em] text-ink/50">Active bookings</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink">{bookings.length}</h2>
        </div>
        <div className="rounded-[30px] bg-white p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.18em] text-ink/50">Average price</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink">{formatCurrency(venues.length ? venues.reduce((sum, venue) => sum + venue.pricePerHour, 0) / venues.length : 0)}</h2>
        </div>
      </section>

      {error && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">{error}</p>}
      {message && <p className="rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">{message}</p>}

      <OwnerVenueForm venue={editingVenue} onSubmit={handleSubmitVenue} submitting={submitting} onCancel={() => setEditingVenue(null)} />

      <section className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Your listings</p>
          <h2 className="font-display text-2xl font-semibold text-ink">Submit and track approval</h2>
          <p className="mt-2 text-sm text-ink/65">New or edited venues stay hidden from players until an admin verifies them.</p>
        </div>
        {loading ? (
          <LoadingState label="Loading owner data..." />
        ) : venues.length ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {venues.map((venue) => (
              <article key={venue._id} className="rounded-[28px] bg-white p-5 shadow-soft">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-2 flex flex-wrap gap-2">
                      <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">{venue.sportType}</span>
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ${statusStyles[venue.status] || statusStyles.pending}`}>{venue.status}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-ink">{venue.name}</h3>
                    <p className="mt-2 text-sm text-ink/70">{venue.area}, {venue.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-ink">{formatCurrency(venue.pricePerHour)}/hr</p>
                    <p className="text-xs text-ink/50">{venue.slots.filter((slot) => !slot.isBooked).length} open slots</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-ink/75">{venue.description}</p>
                {venue.adminNotes && <p className="mt-3 rounded-2xl bg-sand px-4 py-3 text-sm text-ink/70">Admin note: {venue.adminNotes}</p>}
                <div className="mt-5 flex gap-3">
                  <button type="button" onClick={() => setEditingVenue(venue)} className="inline-flex items-center gap-2 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700">
                    <Pencil className="h-4 w-4" />
                    Edit
                  </button>
                  <button type="button" onClick={() => handleDeleteVenue(venue._id)} className="inline-flex items-center gap-2 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState title="No venues yet" description="Create your first venue listing above and it will go to the admin dashboard for verification." />
        )}
      </section>

      <section className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Incoming bookings</p>
          <h2 className="font-display text-2xl font-semibold text-ink">Players booked at your approved venues</h2>
        </div>
        {loading ? (
          <LoadingState label="Loading bookings..." />
        ) : bookings.length ? (
          <div className="grid gap-5">{bookings.map((booking) => <BookingCard key={booking._id} booking={booking} ownerView />)}</div>
        ) : (
          <EmptyState title="No bookings yet" description="Bookings will appear here after your approved venues are reserved by players." />
        )}
      </section>
    </div>
  );
};

export default OwnerDashboardPage;
