import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [character, setCharacter] = useState(false);
  const [number, setNumber] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (number) str += "0123456789";
    if (character) str += "!@#$%^&*_+=-";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass);
  }, [length, character, number]);

  useEffect(() => {
    passwordGenerator();
  }, [length, character, number, passwordGenerator]);

  const copyToClipboard = useCallback(() => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
    document.execCommand("copy");
  }, [password]);

  return (
    <div className="text-3xl font-bold w-max max-w-md mx-auto shadow-md rounded-lg px-4 py-8 mb-10 bg-grey-900">
      Password Generator
      <div className="shadow rounded-lg overflow-hidden mb-4 mt-4 bg-white">
        <div className="flex">
          <input
            type="text"
            value={password}
            placeholder="Password"
            className="outline-none w-full py-2 px-3 text-base text-gray-700"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyToClipboard}
            className="bg-blue-500 text-white px-2 hover:bg-blue-600"
          >
            Copy
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-y-4 text-sm">
        {/* Length Slider */}
        <div className="flex items-center gap-x-2">
          <input
            type="range"
            min={6}
            max={30}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <p className="text-base">Length: {length}</p>
        </div>

        {/* Options */}
        <div className="flex items-center gap-x-4">
          <label className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={character}
              onChange={(e) => setCharacter(e.target.checked)}
            />
            <span>Special Characters</span>
          </label>

          <label className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={number}
              onChange={(e) => setNumber(e.target.checked)}
            />
            <span>Numbers</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default App;
