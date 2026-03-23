import { useState } from "react";
import "./App.css";

import AddItemContainer from "./containers/AddItemContainer/AddItemContainer";
import ToDoListContainer from "./containers/ToDoListContainer/ToDoListContainer";

const App = () => {
  const [itemList, setItemList] = useState([]);
  const handleReset = () => {
    setItemList([]);
  };
  return (
    <>
      <section className="app">
        <h1>My ToDos {itemList.length}</h1>
        <button onClick={handleReset}>Reset</button>
      </section>
      <AddItemContainer itemList={itemList} setItemList={setItemList} />
      <ToDoListContainer itemList={itemList} setItemList={setItemList} />
    </>
  );
};

export default App;
