import "./ListItem.css";

const ListItem = ({ item, handleDelete, index }) => {
  const handleChecked = (e) => {
    console.log(e);
  };
  return (
    <div key={item.id}>
      <input
        type="checkbox"
        id={item.id}
        name={item.id}
        className="list-item"
      />
      <label htmlFor={item.id} className="strikethrough">
        {item.text}
      </label>

      <button value={index} onClick={handleDelete}>
        -
      </button>
    </div>
  );
};
export default ListItem;
