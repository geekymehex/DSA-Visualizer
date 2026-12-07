import { useState } from "react"

function App() {
  const [count, setValue] = useState(0)

  return (
    <>
      <h1>DSA Visualizer</h1>
      <p>{count}</p>
      <button onClick={() => setValue(count + 1)}>Increase</button>
      <button onClick={() => setValue(0)}>Reset</button>
    </>
  )
}

export default App