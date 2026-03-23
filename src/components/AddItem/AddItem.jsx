import "./AddItem.css";

const AddItem = ({ itemList, setItemList }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = { id: crypto.randomUUID(), text: e.target[0].value };
    setItemList([...itemList, newItem]);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" />
      <button type="submit">+</button>
    </form>
  );
};
export default AddItem;
