import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
   <div class="container">
     <div className="card p-4 shadow-sm text-center " >
      <h2 className="mb-3">Counter</h2>
      <p className="fs-3">Count: {count}</p>
      <div className="d-flex justify-content-center gap-2">
        <button className="btn btn-danger" onClick={() => setCount(count - 1)}>
          -1
        </button>
        <button className="btn btn-secondary" onClick={() => setCount(0)}>
          Reset
        </button>
        <button className="btn btn-success" onClick={() => setCount(count + 1)}>
          +1
        </button>
      </div>
    </div>

   </div>
  )
}
