const FILTERS = ["all", "active", "done"];

function FilterBar({ filter, onChange }) {
  return (
    <div className="mb-3 flex gap-1">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={
            "cursor-pointer rounded-xl px-3 py-1.5 font-semibold " +
            (filter === f
              ? "bg-surface text-ink ring-1 ring-inset ring-line"
              : "text-muted")
          }
        >
          {f[0].toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;