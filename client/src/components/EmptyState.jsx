const EmptyState = ({ title, description }) => (
  <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/70 p-8 text-center shadow-soft">
    <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
    <p className="mt-2 text-sm text-ink/70">{description}</p>
  </div>
);

export default EmptyState;
