import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'

async function api(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.status === 204 ? null : res.json()
}

function App() {
  const [health, setHealth] = useState(null)
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [error, setError] = useState(null)

  const load = async () => {
    try {
      setError(null)
      const [h, t] = await Promise.all([api('/health'), api('/tasks')])
      setHealth(h)
      setTasks(t)
    } catch (e) {
      setHealth(null)
      setError(e.message)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const addTask = async (e) => {
    e.preventDefault()
    if (!title.trim()) return
    const task = await api('/tasks', { method: 'POST', body: JSON.stringify({ title }) })
    setTasks([task, ...tasks])
    setTitle('')
  }

  const toggleTask = async (task) => {
    const updated = await api(`/tasks/${task.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ completed: !task.completed }),
    })
    setTasks(tasks.map((t) => (t.id === task.id ? updated : t)))
  }

  const deleteTask = async (task) => {
    await api(`/tasks/${task.id}`, { method: 'DELETE' })
    setTasks(tasks.filter((t) => t.id !== task.id))
  }

  return (
    <main className="container">
      <h1>React + Laravel Demo</h1>
      <p className="muted">API: <code>{API_URL}</code></p>

      <section className="card">
        <div className="card-header">
          <h2>API Health</h2>
          <button onClick={load}>Refresh</button>
        </div>
        {error && <p className="status error">Cannot reach API: {error}</p>}
        {health && (
          <dl className="health">
            {Object.entries(health).map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{String(value)}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <section className="card">
        <h2>Tasks</h2>
        <form onSubmit={addTask} className="task-form">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New task..."
          />
          <button type="submit">Add</button>
        </form>
        <ul className="tasks">
          {tasks.map((task) => (
            <li key={task.id} className={task.completed ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task)} />
                {task.title}
              </label>
              <button className="danger" onClick={() => deleteTask(task)}>Delete</button>
            </li>
          ))}
          {tasks.length === 0 && !error && <li className="muted">No tasks yet.</li>}
        </ul>
      </section>
    </main>
  )
}

export default App
