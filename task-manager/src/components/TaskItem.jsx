import { useState } from "react";
import { today, fmt } from "../utils/dates";

// Full class names, so Tailwind can detect them
const PRIORITY_BAR = {
  high: "bg-danger",
  medium: "bg-accent",
  low: "bg-line",
};

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);

  const priority = task.priority || "medium";
  const overdue = task.due && !task.done && task.due < today();

  function save() {
    const trimmed = text.trim();
    if (trimmed) onEdit(task.id, trimmed);
    else setText(task.text);
    setEditing(false);
  }

  function cancel() {
    setText(task.text);
    setEditing(false);
  }

  return (
    <li className="flex items-center gap-3 border-b border-line px-3.5 py-3 last:border-b-0">
      <span
        className={`w-1 shrink-0 self-stretch rounded-sm ${PRIORITY_BAR[priority]}`}
        title={priority + " priority"}
      />

      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark “${task.text}” done`}
        className="size-5 shrink-0 accent-accent"
      />

      {editing ? (
        <input
          type="text"
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
          className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 py-2 text-ink"
        />
      ) : (
        <div
          className="min-w-0 flex-1 cursor-text wrap-anywhere"
          onDoubleClick={() => setEditing(true)}
        >
          <span className={task.done ? "text-muted line-through" : ""}>
            {task.text}
          </span>
          {task.due && (
            <div className="mt-0.5 text-sm text-muted">
              <span className={overdue ? "font-semibold text-danger" : ""}>
                {overdue ? "Overdue · " : "Due "}
                {fmt(task.due)}
              </span>
            </div>
          )}
        </div>
      )}

      {!editing && (
        <button
          onClick={() => setEditing(true)}
          className="cursor-pointer px-2.5 py-1.5 text-muted hover:text-ink"
        >
          Edit
        </button>
      )}
      <button
        onClick={() => onDelete(task.id)}
        className="cursor-pointer px-2.5 py-1.5 text-muted hover:text-danger"
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;