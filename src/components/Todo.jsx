import { useState } from 'react'

export default function Todo() {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')

  const addTask = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setTasks([...tasks, { id: Date.now(), text, done: false }])
    setText('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? {...task, done: !task.done} : task))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="card p-4 shadow-sm">
      <h2 className="mb-3">Todo List</h2>

      <form onSubmit={addTask} className="d-flex mb-3 gap-2">
        <input
          className="form-control"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New Task"
        />
        <button className="btn btn-primary" type="submit">Add</button>
      </form>

      <ul className="list-group">
        {tasks.length === 0 && (
          <li className="list-group-item text-muted">No tasks yet</li>
        )}
        {tasks.map(task => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <input
                className="form-check-input me-2"
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
                {task.text}
              </span>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
