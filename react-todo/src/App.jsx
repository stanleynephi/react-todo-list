/**application feature creates a form with a button to
 * 1. User inputs what they want to do, clicks on the add button and th
 *event is added to the list
 */

import { useEffect, useState } from "react"
import { NewTodoForm } from "./NewTodoForm"
import { TodoList } from "./TodoList"
import "./app.css"

export default function App() {
  const [todo, setnewTodo] = useState(() => {
    //get the items from the local storage
    const localValue = localStorage.getItem("Todo")
    //if there are items in there, render it
    if (localValue == null) return []

    return JSON.parse(localValue)
  })

  /**use effect to add item to local storage this fuction is use for side loading thing that are not a main part of the side rendering */
  useEffect(() => {
    /**set up local storage and append the todo items into the localstorage */
    localStorage.setItem("Todo", JSON.stringify(todo))
  }, [todo])

  /**function to add todo */
  function addTodo(title) {
    /**set state for the new todo and adds it to the todo items */
    setnewTodo((currentTodo) => {
      return [
        ...currentTodo,
        {
          id: crypto.randomUUID(),
          title,
          completed: false,
        },
      ]
    })
  }

  function toggleTodo(id, completed) {
    setnewTodo((currentTodo) => {
      return currentTodo.map((todos) => {
        if (todos.id === id) {
          return {
            ...todos,
            completed,
          }
        }

        return todos
      })
    })
  }

  function deleteTodo(id) {
    setnewTodo((currentTodo) => {
      return currentTodo.filter((todo) => todo.id !== id)
    })
  }

  const form = (
    <>
      <NewTodoForm onSubmit={addTodo} />
      <h1 className="todo_header">To Do List</h1>
      <TodoList todo={todo} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
    </>
  )

  return form
}
