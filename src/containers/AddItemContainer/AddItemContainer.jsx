import AddItem from "../../components/AddItem/AddItem";

import "./AddItemContainer.css";

const AddItemContainer = ({ itemList, setItemList }) => {
  return (
    <>
      <AddItem itemList={itemList} setItemList={setItemList} />
    </>
  );
};
export default AddItemContainer;
