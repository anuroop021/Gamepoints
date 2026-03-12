import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CalendarDays, Clock3, MapPin, Phone, Star } from "lucide-react";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import useAuth from "../hooks/useAuth";
import api from "../services/api";
import { formatCurrency } from "../utils/formatters";

const VenueDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [bookingSlotId, setBookingSlotId] = useState("");

  useEffect(() => {
    const fetchVenue = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/venues/${id}`);
        setData(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load venue details");
      } finally {
        setLoading(false);
      }
    };

    fetchVenue();
  }, [id]);

  const handleBook = async (slotId) => {
    try {
      setBookingSlotId(slotId);
      setBookingError("");
      setBookingMessage("");
      await api.post("/bookings", { venueId: id, slotId });
      const response = await api.get(`/venues/${id}`);
      setData(response.data);
      setBookingMessage("Slot booked successfully. You can view it in My Bookings.");
    } catch (err) {
      setBookingError(err.response?.data?.message || "Booking failed");
    } finally {
      setBookingSlotId("");
    }
  };

  if (loading) {
    return <LoadingState label="Loading venue details..." />;
  }

  if (error || !data) {
    return <EmptyState title="Venue unavailable" description={error || "Please go back and try another venue."} />;
  }

  const { venue, feedback } = data;

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[36px] bg-white shadow-soft">
        <img src={venue.imageUrl || "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80"} alt={venue.name} className="h-72 w-full object-cover md:h-96" />
        <div className="grid gap-8 p-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">{venue.sportType}</p>
            <h1 className="font-display text-4xl font-semibold text-ink">{venue.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-ink/70"><MapPin className="h-4 w-4 text-brand-600" />{venue.address}</p>
            <p className="mt-5 max-w-3xl text-base leading-7 text-ink/75">{venue.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {venue.amenities.map((item) => (
                <span key={item} className="rounded-full bg-sand px-4 py-2 text-sm font-semibold text-ink/75">{item}</span>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] bg-sand p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-ink/50">Price</p>
                <h2 className="font-display text-3xl font-semibold text-ink">{formatCurrency(venue.pricePerHour)}</h2>
                <p className="text-sm text-ink/60">per hour</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3 text-right shadow-soft">
                <div className="flex items-center gap-1 text-amber-500"><Star className="h-4 w-4 fill-current" /> {venue.ratingAverage || 0}</div>
                <p className="text-xs text-ink/50">{venue.ratingCount} reviews</p>
              </div>
            </div>
            <div className="mt-6 rounded-3xl bg-white p-4 shadow-soft">
              <p className="text-sm font-semibold text-ink">Venue owner</p>
              <p className="mt-2 font-display text-xl text-ink">{venue.owner?.name}</p>
              <p className="mt-1 flex items-center gap-2 text-sm text-ink/60"><Phone className="h-4 w-4 text-brand-600" />{venue.owner?.phone || venue.owner?.email}</p>
            </div>
            {!user && <p className="mt-6 text-sm text-ink/70">Want to book this slot? <Link to="/login" className="font-semibold text-brand-700">Log in as a player</Link>.</p>}
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-5 rounded-[32px] bg-white p-6 shadow-soft">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Available slots</p>
            <h2 className="font-display text-2xl font-semibold text-ink">Choose your time</h2>
          </div>
          {bookingMessage && <p className="rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">{bookingMessage}</p>}
          {bookingError && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">{bookingError}</p>}
          <div className="space-y-3">
            {venue.slots.length ? venue.slots.map((slot) => (
              <div key={slot._id} className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-emerald-100 bg-sand p-4">
                <div className="space-y-1">
                  <p className="flex items-center gap-2 text-sm font-semibold text-ink"><CalendarDays className="h-4 w-4 text-brand-600" /> {slot.date}</p>
                  <p className="flex items-center gap-2 text-sm text-ink/70"><Clock3 className="h-4 w-4 text-brand-600" /> {slot.startTime} - {slot.endTime}</p>
                </div>
                {slot.isBooked ? (
                  <span className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">Booked</span>
                ) : user?.role === "player" ? (
                  <button type="button" onClick={() => handleBook(slot._id)} disabled={bookingSlotId === slot._id} className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70">
                    {bookingSlotId === slot._id ? "Booking..." : "Book slot"}
                  </button>
                ) : (
                  <span className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">Available</span>
                )}
              </div>
            )) : <EmptyState title="No slots yet" description="The venue owner has not added any bookable slots yet." />}
          </div>
        </div>

        <div className="space-y-5 rounded-[32px] bg-white p-6 shadow-soft">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Reviews</p>
            <h2 className="font-display text-2xl font-semibold text-ink">What players are saying</h2>
          </div>
          {feedback.length ? feedback.map((item) => (
            <article key={item._id} className="rounded-3xl bg-sand p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="font-semibold text-ink">{item.user?.name}</p>
                <p className="flex items-center gap-1 text-sm font-semibold text-amber-600"><Star className="h-4 w-4 fill-current" /> {item.rating}</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-ink/75">{item.comment}</p>
            </article>
          )) : <EmptyState title="No feedback yet" description="Bookings can already happen here. Reviews will appear once players share their experience." />}
        </div>
      </section>
    </div>
  );
};

export default VenueDetailsPage;
