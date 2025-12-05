import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <h1>Hello Vercel! 🚀</h1>
      <p>This is my first deployment on Vercel</p>
      <button onClick={() => setCount(count + 1)}>Count is {count}</button>
      <p>
        Deployed on {new Date().toLocaleDateString()} at{" "}
        {new Date().toLocaleTimeString()}
      </p>
    </div>
  );
}

export default App;
