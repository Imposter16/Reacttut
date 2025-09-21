import { useState } from "react";
import "./App.css";
import Card from "./components/Card";

function App() {
  const [count, setCount] = useState(0);
  let obj = {
    cardName: "Fuggy America",
    type: "card",
  };
  return (
    <>
      <h1 className="bg-green-400 p-5 rounded-xl mb-5">Testing Tailwind</h1>
      <Card cardTitle="Demo Card " anyObj={obj} price="Rs.100" />
    </>
  );
}

export default App;
