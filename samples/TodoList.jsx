import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";
import { Checkbox } from "./Checkbox";

// Shows a filterable list of todos.
export default function TodoList({ todos, onToggle }) {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(() => {
    switch (filter) {
      case "done":
        return todos.filter((t) => t.done);
      case "open":
        return todos.filter((t) => !t.done);
      default:
        return todos;
    }
  }, [todos, filter]);

  if (visible.length === 0) {
    return <p className="empty">Nothing to show &mdash; nice work!</p>;
  }

  return (
    <section className="todo-list" aria-label="Todos">
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="done">Done</option>
      </select>
      <ul>
        {visible.map((todo) => (
          <li key={todo.id} data-done={todo.done}>
            <Checkbox checked={todo.done} onChange={() => onToggle(todo.id)} />
            <span>{todo.title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

TodoList.propTypes = {
  todos: PropTypes.arrayOf(PropTypes.object).isRequired,
  onToggle: PropTypes.func,
};
