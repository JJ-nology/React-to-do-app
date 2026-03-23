import "./AddItem.css";

const AddItem = ({ handleAddItem }) => {
  return (
    <form>
      <input type="text">get milk</input>
      <button onClick={handleAddItem}>+</button>
    </form>
  );
};
export default AddItem;
