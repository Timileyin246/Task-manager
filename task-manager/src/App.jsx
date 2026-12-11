import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";

function App() {
  const [tasks, setTasks] = useLocalStorage("tasks-v1", []);
  const [filter, setFilter] = useState("all");

  function addTask({ text, priority, due }) {
    setTasks([{ id: Date.now(), text, priority, due, done: false }, ...tasks]);
  }
  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const editTask = (id, text) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text } : t)));
  const clearDone = () => setTasks(tasks.filter((t) => !t.done));

  const shown = tasks.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.done : t.done
  );
  const left = tasks.filter((t) => !t.done).length;
  const doneCount = tasks.length - left;

  return (
    <div className="mx-auto max-w-xl px-5 pt-10 pb-16">
      <h1 className="mb-1 text-[2.6rem] font-extrabold tracking-tight">Tasks</h1>
      <p className="mb-7 text-muted">
        {tasks.length === 0
          ? "Nothing here yet."
          : `${left} ${left === 1 ? "task" : "tasks"} left to do`}
      </p>

      <TaskForm onAdd={addTask} />
      <FilterBar filter={filter} onChange={setFilter} />
      <TaskList
        tasks={shown}
        totalCount={tasks.length}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
      <Footer doneCount={doneCount} onClearDone={clearDone} />
    </div>
  );
}

export default App;