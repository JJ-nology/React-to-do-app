import ListItem from "../../components/List-Item/ListItem";
import "./ToDoListContainer.css";
const ToDoListContainer = ({ itemList, setItemList }) => {
  console.log("in list container");
  console.log("container:", itemList);

  const handleDelete = (e) => {
    const itemToDelete = e.target.value;
    const newList = itemList.filter((item) => {
      return item.id !== itemToDelete;
    });
    setItemList([...newList]);
  };
  return (
    <>
      {itemList &&
        itemList.map((item, index) => {
          return (
            <ListItem item={item} handleDelete={handleDelete} index={index} />
          );
        })}
    </>
  );
};
export default ToDoListContainer;
