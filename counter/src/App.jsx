import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  // let count = 10;
  const addValue = () => {
    if (count >= 20) {
      return;
    }
    console.log("Value added by 1", setCount(count + 1));
    // setCount((prevCount) => prevCount + 1); this line of code can inc the count by 2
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
