import TaskItem from "./TaskItem";

const box = "rounded-2xl border border-line bg-surface";

function TaskList({ tasks, totalCount, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <ul className={box}>
        <li className="px-3.5 py-7 text-center text-muted">
          {totalCount === 0 ? "Add your first task above." : "No tasks in this view."}
        </li>
      </ul>
    );
  }

  return (
    <ul className={box}>
      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TaskList;