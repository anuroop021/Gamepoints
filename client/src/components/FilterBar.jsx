import { Search } from "lucide-react";
import { sports } from "../utils/constants";

const FilterBar = ({ filters, onChange, cities }) => {
  return (
    <div className="grid gap-4 rounded-[28px] border border-white bg-white p-5 shadow-soft lg:grid-cols-[1.1fr_1fr_1fr_1fr_auto]">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
        <select
          value={filters.city}
          onChange={(event) => onChange("city", event.target.value)}
          className="w-full appearance-none rounded-2xl border border-emerald-100 bg-sand py-3 pl-11 pr-4 outline-none ring-0 transition focus:border-brand-400"
        >
          <option value="">Choose city</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </label>

      <select
        value={filters.sportType}
        onChange={(event) => onChange("sportType", event.target.value)}
        className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none transition focus:border-brand-400"
      >
        <option value="">All sports</option>
        {sports.map((sport) => (
          <option key={sport} value={sport}>
            {sport}
          </option>
        ))}
      </select>

      <input
        type="number"
        value={filters.maxPrice}
        onChange={(event) => onChange("maxPrice", event.target.value)}
        min="0"
        placeholder="Max price/hour"
        className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none transition focus:border-brand-400"
      />

      <select
        value={filters.sortBy}
        onChange={(event) => onChange("sortBy", event.target.value)}
        className="rounded-2xl border border-emerald-100 bg-sand px-4 py-3 outline-none transition focus:border-brand-400"
      >
        <option value="popular">Popular</option>
        <option value="priceLowToHigh">Price: Low to High</option>
        <option value="priceHighToLow">Price: High to Low</option>
        <option value="newest">Newest</option>
      </select>

      <label className="flex items-center justify-center gap-3 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700">
        <input
          type="checkbox"
          checked={filters.availability}
          onChange={(event) => onChange("availability", event.target.checked)}
          className="h-4 w-4 rounded border-brand-200 text-brand-600"
        />
        Open only
      </label>
    </div>
  );
};

export default FilterBar;
