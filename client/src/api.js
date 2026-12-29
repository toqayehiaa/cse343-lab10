const API = import.meta.env.VITE_API_URL;

async function send(options) {
  const res = await fetch(`${API}/api/todos`, options);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

export const getTodos = () => send();

export const addTodo = (title) =>
  send({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
