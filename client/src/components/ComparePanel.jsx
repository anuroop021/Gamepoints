import { formatCurrency } from "../utils/formatters";

const ComparePanel = ({ venues, onRemove }) => {
  if (!venues.length) {
    return null;
  }

  return (
    <section className="rounded-[28px] border border-emerald-100 bg-white p-6 shadow-soft">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Compare venues</p>
          <h2 className="font-display text-2xl font-semibold text-ink">Quick decision table</h2>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-emerald-100 text-ink/60">
              <th className="py-3 pr-4 font-semibold">Venue</th>
              <th className="py-3 pr-4 font-semibold">Location</th>
              <th className="py-3 pr-4 font-semibold">Sport</th>
              <th className="py-3 pr-4 font-semibold">Price</th>
              <th className="py-3 pr-4 font-semibold">Open slots</th>
              <th className="py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {venues.map((venue) => (
              <tr key={venue._id} className="border-b border-emerald-50 last:border-b-0">
                <td className="py-4 pr-4 font-semibold text-ink">{venue.name}</td>
                <td className="py-4 pr-4 text-ink/70">{venue.area}, {venue.city}</td>
                <td className="py-4 pr-4 text-ink/70">{venue.sportType}</td>
                <td className="py-4 pr-4 text-ink/70">{formatCurrency(venue.pricePerHour)}</td>
                <td className="py-4 pr-4 text-ink/70">{venue.slots.filter((slot) => !slot.isBooked).length}</td>
                <td className="py-4">
                  <button type="button" onClick={() => onRemove(venue._id)} className="font-semibold text-brand-700">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ComparePanel;
