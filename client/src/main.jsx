import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { addTodo, getTodos } from "./api";
import "./style.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getTodos().then(setTodos).catch((e) => setError(e.message));
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const todo = await addTodo(title.trim());
      setTodos([...todos, todo]);
      setTitle("");
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <main>
      <h1>Lab 10 Todos</h1>
      <form onSubmit={submit}>
        <input aria-label="New todo" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button>Add</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>{todos.map((t) => <li key={t._id}>{t.title}</li>)}</ul>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
