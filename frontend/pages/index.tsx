import { useEffect, useState } from 'react';

type Todo = { id: number; title: string; done: boolean };

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');

  const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  async function fetchTodos() {
    const res = await fetch(`${api}/todos`);
    const data = await res.json();
    setTodos(data);
  }

  useEffect(() => { fetchTodos(); }, []);

  async function addTodo(e:any) {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch(`${api}/todos`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title }) });
    setTitle('');
    fetchTodos();
  }

  async function toggle(t: Todo) {
    await fetch(`${api}/todos/${t.id}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ done: !t.done }) });
    fetchTodos();
  }

  async function remove(id:number) {
    await fetch(`${api}/todos/${id}`, { method: 'DELETE' });
    fetchTodos();
  }

  return (
    <div style={{ maxWidth: 680, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1>Todo List</h1>
      <form onSubmit={addTodo}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New todo" />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map(t => (
          <li key={t.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" checked={t.done} onChange={()=>toggle(t)} />
            <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span>
            <button onClick={()=>remove(t.id)} style={{ marginLeft: 'auto' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
