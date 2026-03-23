import "./AddItem.css";

const AddItem = ({ itemList, setItemList }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = { id: crypto.randomUUID(), text: e.target[0].value };
    setItemList([...itemList, newItem]);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" id="addItem" size={40} required autoFocus />
      <button type="submit" id="plusButton">
        +
      </button>
    </form>
  );
};
export default AddItem;
