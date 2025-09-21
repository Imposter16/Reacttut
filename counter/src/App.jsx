import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  let [count, setCount] = useState(10);
  // let count = 10;
  const addValue = () => {
    if (count >= 20) {
      return;
    }
    console.log("Value added by 1", setCount(count + 1));
  };
  const decreaseValue = () => {
    if (count > 0) {
      console.log("Value subtracted by 1", setCount(count - 1));
      return;
    }
  };

  return (
    <>
      <h1>Hello Counter</h1>
      <h2>Counter Value: {count}</h2>
      <button onClick={addValue}>Increase Value</button>
      <button onClick={decreaseValue}>Decrease Value</button>
    </>
  );
}

export default App;
