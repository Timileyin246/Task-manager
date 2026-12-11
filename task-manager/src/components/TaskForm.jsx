import { useState } from "react";

const field =
  "rounded-xl border border-line bg-surface text-ink";

function TaskForm({ onAdd }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [due, setDue] = useState("");

  function submit() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd({ text: trimmed, priority, due });
    setText("");
    setDue("");
  }

  return (
    <>
      <div className="mb-5 flex gap-2">
        <input
          type="text"
          placeholder="What needs doing?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          aria-label="New task"
          className={`${field} min-w-0 flex-1 px-3.5 py-3`}
        />
        <button
          onClick={submit}
          className="cursor-pointer rounded-xl bg-accent px-5 py-3 font-semibold text-accent-ink"
        >
          Add task
        </button>
      </div>

      <div className="-mt-2 mb-5 flex flex-wrap gap-2">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Priority"
          className={`${field} px-2.5 py-2`}
        >
          <option value="low">Low priority</option>
          <option value="medium">Medium priority</option>
          <option value="high">High priority</option>
        </select>
        <input
          type="date"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          aria-label="Due date"
          className={`${field} px-2.5 py-2`}
        />
      </div>
    </>
  );
}

export default TaskForm;