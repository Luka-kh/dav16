import { useEffect, useState } from "react";
import trashIcon from "../assets/trash.svg";
import "./TodoApp.css";

type Todo = {
  id: number;
  title: string;
  time: string;
  completed: boolean;
}

export default function TodoApp() {
  const [note, setNote] = useState<string>("")
  const [currentDate, setCurrentDate] = useState<Date>(new Date())

  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 1,
      title: "Dinner",
      time: "Today at 8:00 PM",
      completed: true,
    },
    {
      id: 2,
      title: "Walk with Coby",
      time: "Today at 3:30 PM",
      completed: false,
    },
    {
      id: 3,
      title: "Buy Groceries",
      time: "Today at 10:00 AM",
      completed: false,
    },
    {
      id: 4,
      title: "Go to repair shop",
      time: "Today at 9:00 AM",
      completed: false,
    },
  ])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, [])

  const dayName = currentDate.toLocaleDateString("en-US", {
    weekday: "short",
  })

  const dayNumber = currentDate.getDate();

  const currentTime = currentDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })

  const addTodo = (): void => {
    const trimmedNote = note.trim();

    if (trimmedNote === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      title: trimmedNote,
      time: `Today at ${currentTime}`,
      completed: false,
    }

    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setNote("");
  }

  const toggleTodo = (id: number): void => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    )
  }

  const deleteTodo = (id: number): void => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  return (
    <main className="page">
      <h1 className="main-title">Todo</h1>

      <section className="todo-card">
        <div className="card-header">
          <div className="time-box">
            <p>
              {dayName} {dayNumber}
            </p>
            <h2>{currentTime}</h2>
          </div>
        </div>

        <div className="input-row">
          <div className="input-box">
            <span className="input-check">✓</span>

            <input
              type="text"
              placeholder="Note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  addTodo();
                }
              }}
            />
          </div>

          <button className="add-btn" onClick={addTodo}>
            +
          </button>
        </div>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <div className="todo-info">
                <h3>{todo.title}</h3>
                <p>{todo.time}</p>
              </div>

              <div className="todo-actions">
                <button
                  className={todo.completed ? "circle checked" : "circle"}
                  onClick={() => toggleTodo(todo.id)}
                  aria-label="Toggle todo"
                >
                  {todo.completed ? "✓" : ""}
                </button>

                <button
                  className="trash"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="Delete todo"
                >
                  <img src={trashIcon} alt="" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}