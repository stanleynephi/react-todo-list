/**create a form component for react */
import { useState } from "react"
import "./forms.css"

export function NewTodoForm({ onSubmit }) {
  const [newitem, setnewItem] = useState("")
  /**function to add a new todo and handle submit */
  function submitHandler(e) {
    e.preventDefault()

    if (newitem.trim === "") return

    onSubmit(newitem)
    setnewItem("")
  }

  return (
    <form className="todo_forms" onSubmit={submitHandler}>
      <div className="to-do-list">
        <label htmlFor="newitem">New Item</label>
        <input
          value={newitem}
          onChange={(e) => setnewItem(e.target.value)}
          id="newitem"
          type="text"
          name="todo_item"
        />
      </div>
      <button className="btn">Add Item</button>
    </form>
  )
}
