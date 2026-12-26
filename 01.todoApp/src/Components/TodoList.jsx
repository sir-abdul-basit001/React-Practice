import { FaCheck, FaXmark } from "react-icons/fa6"
import "./TodoList.css"

const TodoList = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={todo.done ? "todolist done" : "todolist"}>
      <button
        className="check"
        aria-label="Toggle done"
        onClick={() => onToggle(todo.id)}
      >
        <FaCheck />
      </button>
      <p>{todo.text}</p>
      <button
        className="remove"
        aria-label="Delete task"
        onClick={() => onDelete(todo.id)}
      >
        <FaXmark />
      </button>
    </div>
  )
}

export default TodoList
