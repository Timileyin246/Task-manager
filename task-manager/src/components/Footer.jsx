function Footer({ doneCount, onClearDone }) {
  return (
    <div className="mt-3 flex items-center justify-between text-sm text-muted">
      <span>Double-click a task to edit it</span>
      {doneCount > 0 && (
        <button
          onClick={onClearDone}
          className="cursor-pointer px-2.5 py-1.5 hover:text-ink"
        >
          Clear {doneCount} done
        </button>
      )}
    </div>
  );
}

export default Footer;