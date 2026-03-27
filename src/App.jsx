import { useState } from "react";
import "./App.css";

import AddItemContainer from "./containers/AddItemContainer/AddItemContainer";
import ToDoListContainer from "./containers/ToDoListContainer/ToDoListContainer";
import FactContainer from "./containers/FactContainer/FactContainer";

const App = () => {
  const [itemList, setItemList] = useState([]);
  const handleReset = () => {
    setItemList([]);
  };
  return (
    <>
      <section className="app">
        <div>
          <FactContainer />
          <h1>
            My {itemList.length} To {itemList.length == "1" ? "Do" : "Do's"}
          </h1>
          <button onClick={handleReset} id="resetButton">
            Reset
          </button>
        </div>
        <AddItemContainer itemList={itemList} setItemList={setItemList} />

        <ToDoListContainer itemList={itemList} setItemList={setItemList} />
      </section>
    </>
  );
};

export default App;
