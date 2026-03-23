import { useState } from "react";
import "./App.css";

import AddItemContainer from "./containers/AddItemContainer/AddItemContainer";

function App() {
  const [itemList, setItemList] = useState([]);

  console.log("app started");
  return (
    <>
      <section className="app">
        <h1>My ToDos</h1>
        <button>Reset</button>
      </section>
      <AddItemContainer itemList={itemList} setItemList={setItemList} />
    </>
  );
}

export default App;
