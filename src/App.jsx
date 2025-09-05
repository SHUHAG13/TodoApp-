import Counter from './components/Counter'
import Todo from './components/Todo'

export default function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Simple React Project</h1>
      <Counter />
      <hr />
      <Todo />
    </div>
  )
}
