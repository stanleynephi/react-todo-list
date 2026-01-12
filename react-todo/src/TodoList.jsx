import { TodoItem } from "./todoitems"
import "./list.css"

export function TodoList({ todo, toggleTodo, deleteTodo }) {
  return (
    <ul className="list">
      {todo.length === 0 && "No Todo"}
      {/* loop through the todo list using map */}
      {todo.map((td) => {
        return (
          <TodoItem
            {...td}
            key={td.id}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        )
      })}
    </ul>
  )
}
