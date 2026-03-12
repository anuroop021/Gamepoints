import { Link } from "react-router-dom";
import { Clock3, IndianRupee, MapPin, Star } from "lucide-react";
import { formatCurrency, getOpenSlotsCount } from "../utils/formatters";

const VenueCard = ({ venue, selected, onToggleCompare }) => {
  const openSlots = getOpenSlotsCount(venue.slots);

  return (
    <article className="overflow-hidden rounded-[28px] border border-white bg-white shadow-soft transition hover:-translate-y-1">
      <img
        src={venue.imageUrl || "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80"}
        alt={venue.name}
        className="h-48 w-full object-cover"
      />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
              {venue.sportType}
            </p>
            <h3 className="font-display text-xl font-semibold text-ink">{venue.name}</h3>
            <p className="mt-1 flex items-center gap-2 text-sm text-ink/70">
              <MapPin className="h-4 w-4 text-brand-600" />
              {venue.area}, {venue.city}
            </p>
          </div>
          <div className="rounded-2xl bg-amber-50 px-3 py-2 text-right text-sm font-semibold text-amber-700">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-current" />
              {venue.ratingAverage || 0}
            </div>
            <span className="text-xs text-amber-600">{venue.ratingCount} reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-sand px-4 py-3">
            <div className="mb-1 flex items-center gap-2 text-ink/70">
              <IndianRupee className="h-4 w-4 text-brand-600" />
              Price
            </div>
            <p className="font-semibold text-ink">{formatCurrency(venue.pricePerHour)}/hour</p>
          </div>
          <div className="rounded-2xl bg-sand px-4 py-3">
            <div className="mb-1 flex items-center gap-2 text-ink/70">
              <Clock3 className="h-4 w-4 text-brand-600" />
              Availability
            </div>
            <p className="font-semibold text-ink">{openSlots} open slots</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            to={`/venues/${venue._id}`}
            className="flex-1 rounded-2xl bg-ink px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-ink/90"
          >
            View details
          </Link>
          <button
            type="button"
            onClick={() => onToggleCompare(venue._id)}
            className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
              selected ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700 hover:bg-brand-100"
            }`}
          >
            {selected ? "Selected" : "Compare"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default VenueCard;
