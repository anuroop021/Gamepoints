import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import AnimatedStat from "../components/AnimatedStat";
import ComparePanel from "../components/ComparePanel";
import EmptyState from "../components/EmptyState";
import FilterBar from "../components/FilterBar";
import LoadingState from "../components/LoadingState";
import VenueCard from "../components/VenueCard";
import api from "../services/api";

const HomePage = () => {
  const [venues, setVenues] = useState([]);
  const [cities, setCities] = useState([]);
  const [stats, setStats] = useState({ ownerCount: 0, playerCount: 0, bookingCount: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ city: "", sportType: "", maxPrice: "", availability: false, sortBy: "popular" });
  const [compareIds, setCompareIds] = useState([]);

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const [statsResponse, filtersResponse] = await Promise.all([
          api.get("/venues/stats/platform"),
          api.get("/venues/meta/filters")
        ]);
        setStats(statsResponse.data);
        setCities(filtersResponse.data.cities || []);
      } catch (err) {
        console.error("Could not load homepage metadata", err);
      }
    };

    fetchMeta();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const fetchVenues = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await api.get("/venues", {
          params: {
            city: filters.city || undefined,
            sportType: filters.sportType || undefined,
            maxPrice: filters.maxPrice || undefined,
            availability: filters.availability || undefined,
            sortBy: filters.sortBy || undefined
          },
          signal: controller.signal
        });
        setVenues(response.data);
      } catch (err) {
        if (err.name !== "CanceledError") {
          setError(err.response?.data?.message || "Could not load venues");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchVenues();
    return () => controller.abort();
  }, [filters]);

  const compareVenues = useMemo(
    () => venues.filter((venue) => compareIds.includes(venue._id)),
    [venues, compareIds]
  );

  const handleFilterChange = (field, value) => {
    setFilters((current) => ({ ...current, [field]: value }));
  };

  const handleToggleCompare = (venueId) => {
    setCompareIds((current) => {
      if (current.includes(venueId)) {
        return current.filter((id) => id !== venueId);
      }

      if (current.length === 3) {
        return [...current.slice(1), venueId];
      }

      return [...current, venueId];
    });
  };

  return (
    <div className="space-y-8">
      <section className="grid gap-8 rounded-[36px] bg-white/75 p-8 shadow-soft backdrop-blur lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
            <Sparkles className="h-4 w-4" />
            Sports venue booking for college communities
          </p>
          <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Book verified turfs and courts with smarter discovery filters.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/70">
            Compare cricket turfs, football turfs, badminton courts, and tennis courts by city, price, popularity, and slot availability. Only admin-approved venues are shown to players.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/signup" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
              Launch your account
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#venues" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/90">
              Browse venues
            </a>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-sand p-4">
              <Trophy className="mb-3 h-6 w-6 text-brand-600" />
              <h3 className="font-display text-lg font-semibold">Smarter sorting</h3>
              <p className="mt-2 text-sm text-ink/70">Switch between popular venues and low-to-high or high-to-low price views.</p>
            </div>
            <div className="rounded-3xl bg-sand p-4">
              <ShieldCheck className="mb-3 h-6 w-6 text-brand-600" />
              <h3 className="font-display text-lg font-semibold">Verified listings only</h3>
              <p className="mt-2 text-sm text-ink/70">Owners submit venues, and admins approve them before they become public.</p>
            </div>
            <div className="rounded-3xl bg-sand p-4">
              <Sparkles className="mb-3 h-6 w-6 text-brand-600" />
              <h3 className="font-display text-lg font-semibold">City-first discovery</h3>
              <p className="mt-2 text-sm text-ink/70">Users can choose from the actual cities currently available on the platform.</p>
            </div>
          </div>
        </div>

        <div className="space-y-6 rounded-[32px] bg-ink p-6 text-white shadow-soft">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-200">How Gamepoints works</p>
            <div className="mt-6 space-y-4">
              {["Browse approved venues and compare real options", "Pick a city, sort results, and choose an available slot", "Book instantly and track all bookings in one place", "Venue owners submit listings and admins verify them before going live"].map((step, index) => (
                <div key={step} className="flex gap-4 rounded-3xl bg-white/8 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 font-display text-lg font-semibold text-white">{index + 1}</div>
                  <p className="pt-2 text-sm text-white/80">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <AnimatedStat value={stats.ownerCount} label="Venue owners" accent="text-brand-200" />
            <AnimatedStat value={stats.playerCount} label="Players" accent="text-emerald-200" />
            <AnimatedStat value={stats.bookingCount} label="Bookings" accent="text-amber-200" />
          </div>
        </div>
      </section>

      <section id="venues" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Explore</p>
            <h2 className="font-display text-3xl font-semibold text-ink">Find your next verified game slot</h2>
          </div>
          <p className="text-sm text-ink/60">Select up to 3 venues to compare side by side.</p>
        </div>

        <FilterBar filters={filters} onChange={handleFilterChange} cities={cities} />
        <ComparePanel venues={compareVenues} onRemove={handleToggleCompare} />

        {loading ? (
          <LoadingState label="Loading venues..." />
        ) : error ? (
          <EmptyState title="Could not load venues" description={error} />
        ) : venues.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {venues.map((venue) => (
              <VenueCard
                key={venue._id}
                venue={venue}
                selected={compareIds.includes(venue._id)}
                onToggleCompare={handleToggleCompare}
              />
            ))}
          </div>
        ) : (
          <EmptyState title="No approved venues match these filters" description="Try another city, sport, or price range to widen the search." />
        )}
      </section>
    </div>
  );
};

export default HomePage;
