import { useEffect, useState } from "react"
import {
  FaArrowRight,
  FaCalendarDays,
  FaHouse,
  FaMagnifyingGlass,
  FaPlus,
} from "react-icons/fa6"
import "./Todo.css"
import TodoList from "./TodoList"

const USER_NAME = "Bro"
const FILTERS = ["All", "Active", "Done"]

const toKey = (date) => date.toLocaleDateString("en-CA")

const getWeek = () => {
  const today = new Date()
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(today)
    day.setDate(today.getDate() - today.getDay() + i)
    return day
  })
}

// Reads saved todos and fills fields missing from the old format
const loadTodos = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("Todos")) || []
    return saved.map((todo) => ({
      id: crypto.randomUUID(),
      done: false,
      date: toKey(new Date()),
      ...todo,
    }))
  } catch {
    return []
  }
}

const Todo = () => {
  const [todos, setTodos] = useState(loadTodos)
  const [screen, setScreen] = useState("welcome")
  const [text, setText] = useState("")
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")
  const [selected, setSelected] = useState(toKey(new Date()))

  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(todos))
  }, [todos])

  const activeDate = screen === "home" ? toKey(new Date()) : selected
  const dayTodos = todos.filter((todo) => todo.date === activeDate)
  const doneCount = dayTodos.filter((todo) => todo.done).length
  const percent = dayTodos.length
    ? Math.round((doneCount / dayTodos.length) * 100)
    : 0

  const visible = dayTodos.filter(
    (todo) =>
      todo.text.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || todo.done === (filter === "Done")),
  )

  const addTodo = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    const todo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      done: false,
      date: activeDate,
    }
    setTodos([...todos, todo])
    setText("")
  }

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id))

  const changeScreen = (name) => {
    setScreen(name)
    setSearch("")
    setFilter("All")
  }

  if (screen === "welcome") {
    return (
      <main className="app welcome">
        <h1>
          Your <span>Daily</span>
          <br />
          Productivity
          <br />
          <span>Starts</span> Here
        </h1>
        <p>Plan tasks, stay focused and finish your goals one day at a time.</p>
        <button className="start" onClick={() => changeScreen("home")}>
          Get Started
          <i>
            <FaArrowRight />
          </i>
        </button>
      </main>
    )
  }

  return (
    <main className="app">
      {screen === "home" ? (
        <>
          <header>
            <h2>
              Hello, <span>{USER_NAME}</span>
            </h2>
            <p>You have {dayTodos.length - doneCount} tasks left today</p>
          </header>

          <label className="search">
            <FaMagnifyingGlass />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks"
            />
          </label>

          <section className="progress">
            <h3>Today's Progress</h3>
            <p>
              {doneCount} of {dayTodos.length} done
            </p>
            <strong>{percent}%</strong>
            <div className="bar" style={{ width: `${percent}%` }} />
          </section>

          <div className="pills">
            {FILTERS.map((name) => (
              <button
                key={name}
                className={filter === name ? "active" : ""}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <header>
            <p>Selected day</p>
            <h3>
              {new Date(`${selected}T00:00`).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </h3>
          </header>

          <div className="week">
            {getWeek().map((day) => (
              <button
                key={toKey(day)}
                className={selected === toKey(day) ? "active" : ""}
                onClick={() => setSelected(toKey(day))}
              >
                {day.toLocaleDateString("en-US", { weekday: "short" })}
                <b>{day.getDate()}</b>
              </button>
            ))}
          </div>
        </>
      )}

      <form className="add" onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Express your Todo here..."
        />
        <button aria-label="Add task">
          <FaPlus />
        </button>
      </form>

      <div className="todo-list">
        {visible.length === 0 && <p>No tasks here. Add one above.</p>}
        {visible.map((todo) => (
          <TodoList
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </div>

      <nav>
        <button
          aria-label="Home"
          className={screen === "home" ? "active" : ""}
          onClick={() => changeScreen("home")}
        >
          <FaHouse />
        </button>
        <button
          aria-label="Calendar"
          className={screen === "calendar" ? "active" : ""}
          onClick={() => changeScreen("calendar")}
        >
          <FaCalendarDays />
        </button>
      </nav>
    </main>
  )
}

export default Todo
