import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { formatCurrency } from "../utils/formatters";

const BookingCard = ({ booking, ownerView = false }) => {
  const counterpart = ownerView ? booking.player : booking.owner;

  return (
    <article className="rounded-[26px] border border-white bg-white p-5 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
            {booking.venue?.sportType || "Booking"}
          </p>
          <h3 className="font-display text-xl font-semibold text-ink">{booking.venue?.name}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-ink/70">
            <MapPin className="h-4 w-4 text-brand-600" />
            {booking.venue?.area}, {booking.venue?.city}
          </p>
        </div>
        <div className="rounded-2xl bg-sand px-4 py-3 text-right">
          <p className="text-xs uppercase tracking-[0.18em] text-ink/50">Total</p>
          <p className="font-semibold text-ink">{formatCurrency(booking.totalPrice)}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl bg-sand px-4 py-3 text-sm text-ink/80">
          <div className="mb-1 flex items-center gap-2 text-ink/60">
            <CalendarDays className="h-4 w-4 text-brand-600" />
            Date
          </div>
          <p className="font-semibold text-ink">{booking.slotDate}</p>
        </div>
        <div className="rounded-2xl bg-sand px-4 py-3 text-sm text-ink/80">
          <div className="mb-1 flex items-center gap-2 text-ink/60">
            <Clock3 className="h-4 w-4 text-brand-600" />
            Slot
          </div>
          <p className="font-semibold text-ink">{booking.slotStartTime} - {booking.slotEndTime}</p>
        </div>
        <div className="rounded-2xl bg-sand px-4 py-3 text-sm text-ink/80">
          <div className="mb-1 text-ink/60">{ownerView ? "Player" : "Venue owner"}</div>
          <p className="font-semibold text-ink">{counterpart?.name}</p>
          <p className="text-xs text-ink/60">{counterpart?.phone || counterpart?.email}</p>
        </div>
      </div>
    </article>
  );
};

export default BookingCard;
