import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
// import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section className="app">
        <h1>My ToDos</h1>
        <button>Reset</button>
      </section>
    </>
  );
}

export default App;
