import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("white");

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-10 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-2 px-3 py-2 bg-slate-200 shadow-lg rounded-xl ">
          <button
            onClick={() => {
              setColor("green");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#34D399" }} // green
          >
            Green
          </button>
          <button
            onClick={() => {
              setColor("#F87171");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#F87171" }} // red
          >
            Red
          </button>
          <button
            onClick={() => {
              setColor("#60A5FA");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#60A5FA" }} // blue
          >
            Blue
          </button>
          <button
            onClick={() => {
              setColor("#FBBF24");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#" }} // yellow
          >
            Yellow
          </button>
          <button
            onClick={() => {
              setColor("#A78BFA");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#A78BFA" }} // purple
          >
            Purple
          </button>
          <button
            onClick={() => {
              setColor("#F472B6");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#F472B6" }} // pink
          >
            Pink
          </button>
          <button
            onClick={() => {
              setColor("#38BDF8");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#38BDF8" }} // sky
          >
            Sky
          </button>
          <button
            onClick={() => {
              setColor("#4ADE80");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#4ADE80" }} // lime
          >
            Lime
          </button>
          <button
            onClick={() => {
              setColor("#FACC15");
            }}
            className="outline-none px-2 py-1 rounded-full text-black shadow-lg"
            style={{ backgroundColor: "#FACC15" }} // amber
          >
            Amber
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
