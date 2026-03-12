import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, ShieldAlert, XCircle } from "lucide-react";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import api from "../services/api";
import { formatCurrency } from "../utils/formatters";

const statusTone = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-brand-50 text-brand-700",
  rejected: "bg-rose-50 text-rose-600"
};

const AdminDashboardPage = () => {
  const [venues, setVenues] = useState([]);
  const [status, setStatus] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState("");

  const loadVenues = async (currentStatus = status) => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/venues/admin/manage", { params: { status: currentStatus } });
      setVenues(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load admin review queue");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVenues(status);
  }, [status]);

  const handleModeration = async (venueId, action) => {
    try {
      setProcessingId(venueId);
      setMessage("");
      setError("");
      await api.patch(`/venues/admin/${venueId}/${action}`);
      await loadVenues(status);
      setMessage(`Venue ${action === "approve" ? "approved" : "rejected"} successfully.`);
    } catch (err) {
      setError(err.response?.data?.message || `Could not ${action} venue`);
    } finally {
      setProcessingId("");
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] bg-white p-8 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Admin dashboard</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Review and verify venue listings</h1>
        <p className="mt-3 max-w-3xl text-sm text-ink/70">Owners can submit venues, but only admin-approved listings appear on the public browse page. Review pending submissions, approve real venues, and reject unclear ones.</p>
      </section>

      <section className="flex flex-wrap gap-3">
        {["pending", "approved", "rejected", "all"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStatus(item)}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${status === item ? "bg-brand-600 text-white" : "bg-white text-ink shadow-soft"}`}
          >
            {item}
          </button>
        ))}
      </section>

      {message && <p className="rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">{message}</p>}
      {error && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">{error}</p>}

      {loading ? (
        <LoadingState label="Loading admin review queue..." />
      ) : venues.length ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {venues.map((venue) => (
            <article key={venue._id} className="rounded-[28px] bg-white p-6 shadow-soft">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-2 flex flex-wrap gap-2">
                    <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">{venue.sportType}</span>
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ${statusTone[venue.status] || statusTone.pending}`}>{venue.status}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-ink">{venue.name}</h2>
                  <p className="mt-2 text-sm text-ink/70">{venue.area}, {venue.city}</p>
                  <p className="mt-1 text-xs text-ink/55">Owner: {venue.owner?.name} ({venue.owner?.email})</p>
                </div>
                <div className="rounded-2xl bg-sand px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.16em] text-ink/50">Price</p>
                  <p className="font-semibold text-ink">{formatCurrency(venue.pricePerHour)}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-ink/75">{venue.description}</p>
              <div className="mt-4 rounded-2xl bg-sand px-4 py-3 text-sm text-ink/70">
                <p><strong>Address:</strong> {venue.address}</p>
                <p className="mt-2"><strong>Amenities:</strong> {venue.amenities.join(", ")}</p>
                <p className="mt-2"><strong>Slots:</strong> {venue.slots.length}</p>
                {venue.adminNotes && <p className="mt-2"><strong>Admin note:</strong> {venue.adminNotes}</p>}
              </div>

              {venue.status === "pending" ? (
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleModeration(venue._id, "approve")}
                    disabled={processingId === venue._id}
                    className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeration(venue._id, "reject")}
                    disabled={processingId === venue._id}
                    className="inline-flex items-center gap-2 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 disabled:opacity-70"
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </button>
                </div>
              ) : (
                <div className="mt-5 flex items-center gap-2 text-sm font-medium text-ink/65">
                  {venue.status === "approved" ? <Clock3 className="h-4 w-4 text-brand-600" /> : <ShieldAlert className="h-4 w-4 text-rose-500" />}
                  {venue.status === "approved" ? "This venue is already live for players." : "This venue is hidden from players until it is approved."}
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No venues in this review bucket" description="Switch the status filter or wait for new owner submissions." />
      )}
    </div>
  );
};

export default AdminDashboardPage;
