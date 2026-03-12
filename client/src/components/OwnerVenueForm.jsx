import { useEffect, useState } from "react";
import { initialVenueForm, sports, hydrateVenueForm, buildVenuePayload } from "../utils/constants";

const OwnerVenueForm = ({ venue, onSubmit, submitting, onCancel }) => {
  const [form, setForm] = useState(initialVenueForm);

  useEffect(() => {
    setForm(venue ? hydrateVenueForm(venue) : initialVenueForm);
  }, [venue]);

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(buildVenuePayload(form, venue));
    if (!venue) {
      setForm(initialVenueForm);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-[28px] border border-white bg-white p-6 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Owner tools</p>
          <h2 className="font-display text-2xl font-semibold text-ink">{venue ? "Edit venue" : "Add a new venue"}</h2>
        </div>
        {venue && (
          <button type="button" onClick={onCancel} className="rounded-full bg-sand px-4 py-2 text-sm font-semibold text-ink">
            Cancel edit
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <input value={form.name} onChange={(e) => handleChange("name", e.target.value)} required placeholder="Venue name" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <select value={form.sportType} onChange={(e) => handleChange("sportType", e.target.value)} className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400">
          {sports.map((sport) => (
            <option key={sport} value={sport}>{sport}</option>
          ))}
        </select>
        <input value={form.city} onChange={(e) => handleChange("city", e.target.value)} required placeholder="City" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <input value={form.area} onChange={(e) => handleChange("area", e.target.value)} required placeholder="Area / locality" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <input value={form.pricePerHour} onChange={(e) => handleChange("pricePerHour", e.target.value)} required min="0" type="number" placeholder="Price per hour" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
        <input value={form.imageUrl} onChange={(e) => handleChange("imageUrl", e.target.value)} placeholder="Venue image URL" className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
      </div>

      <input value={form.address} onChange={(e) => handleChange("address", e.target.value)} required placeholder="Full address" className="w-full rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
      <textarea value={form.description} onChange={(e) => handleChange("description", e.target.value)} required rows="4" placeholder="Venue description" className="w-full rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
      <input value={form.amenitiesInput} onChange={(e) => handleChange("amenitiesInput", e.target.value)} placeholder="Amenities separated by commas" className="w-full rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />
      <textarea value={form.slotsInput} onChange={(e) => handleChange("slotsInput", e.target.value)} rows="5" placeholder="One slot per line: YYYY-MM-DD | 18:00 | 19:00" className="w-full rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none focus:border-brand-400" />

      <button type="submit" disabled={submitting} className="rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70">
        {submitting ? "Saving..." : venue ? "Update venue" : "Create venue"}
      </button>
    </form>
  );
};

export default OwnerVenueForm;
