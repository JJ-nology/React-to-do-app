import ListItem from "../../components/List-Item/ListItem";
import "./ToDoListContainer.css";
const ToDoListContainer = ({ itemList, setItemList }) => {
  console.log("in list container");
  console.log("container:", itemList);

  const handleDelete = (e) => {
    const itemToDelete = e.target.value;
    // console.log("this is the list", itemList);
    const newList = itemList.filter((item, index) => {
      //  console.log(item.id, itemToDelete);
      return index !== itemToDelete;
    });
    console.log("filtered list:", newList);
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
      <h2>yes this works</h2>
    </>
  );
};
export default ToDoListContainer;
