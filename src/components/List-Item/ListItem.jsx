import "./ListItem.css";

const ListItem = ({ item, handleDelete }) => {
  return (
    <div key={item.id}>
      <input
        type="checkbox"
        id={item.id}
        name={item.id}
        className="listItem"
        width={10}
      />
      <label htmlFor={item.id} className="strikethrough">
        {item.text}
      </label>

      <button value={item.id} onClick={handleDelete} className="itemButton">
        -
      </button>
    </div>
  );
};
export default ListItem;
