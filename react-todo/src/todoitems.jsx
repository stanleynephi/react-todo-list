import "./items.css"

export function TodoItem({ title, completed, id, toggleTodo, deleteTodo }) {
  return (
    <li className={`items ${completed ? "completed" : ""}`}>
      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => {
            toggleTodo(id, e.target.checked)
          }}
        />
        {title}
      </label>
      <button
        onClick={() => {
          deleteTodo(id)
        }}
        className="btn-danger"
      >
        {" "}
        Delete Activity
      </button>
    </li>
  )
}
