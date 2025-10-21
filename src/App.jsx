import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  // 👉 Handle button click
  const handleClick = (value) => {
    const lastChar = input.slice(-1);
    const operators = ["+", "-", "*", "/", "%"];

    // Prevent double operators (like ++, **, etc.)
    if (operators.includes(lastChar) && operators.includes(value)) return;

    // Prevent operator at start
    if (input === "" && operators.includes(value)) return;

    setInput(input + value);
  };

  // 👉 Calculate result
  const calculate = () => {
    try {
      // Replace % with /100 for percentage logic
      const expression = input.replace(/%/g, "/100");
      setInput(eval(expression).toString());
    } catch (err) {
      setInput("Error");
    }
  };

  // 👉 Clear all input
  const clear = () => setInput("");

  // 👉 Delete one character
  const deleteLast = () => setInput((prev) => prev.slice(0, -1));

  // 👉 Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;
      const validKeys = /[0-9+\-*/.%=]/;

      if (validKeys.test(key)) {
        if (key === "=") calculate();
        else handleClick(key);
      } else if (key === "Enter") calculate();
      else if (key === "Backspace") deleteLast();
      else if (key === "Escape") clear();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div className="calculator">
      <div className="display">{input || "0"}</div>

      <div className="buttons">
        {/* Top row */}
        <button onClick={clear} className="clear">AC</button>
        <button onClick={deleteLast} className="del">DEL</button>
        <button onClick={() => handleClick("%")}>%</button>
        <button onClick={() => handleClick("/")}>÷</button>

        {/* Number rows */}
        {[7, 8, 9].map((n) => (
          <button key={n} onClick={() => handleClick(n.toString())}>
            {n}
          </button>
        ))}
        <button onClick={() => handleClick("*")}>×</button>

        {[4, 5, 6].map((n) => (
          <button key={n} onClick={() => handleClick(n.toString())}>
            {n}
          </button>
        ))}
        <button onClick={() => handleClick("-")}>−</button>

        {[1, 2, 3].map((n) => (
          <button key={n} onClick={() => handleClick(n.toString())}>
            {n}
          </button>
        ))}
        <button onClick={() => handleClick("+")}>+</button>

        {/* Bottom row */}
        <button onClick={() => handleClick("00")}>00</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button onClick={calculate} className="equal">=</button>
      </div>
    </div>
  );
}

export default App;
