const LoadingState = ({ label = "Loading..." }) => (
  <div className="rounded-3xl border border-emerald-100 bg-white p-10 text-center text-sm font-semibold text-ink/70 shadow-soft">
    {label}
  </div>
);

export default LoadingState;
