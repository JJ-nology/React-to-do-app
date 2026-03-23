import AddItem from "../../components/AddItem/AddItem";

import "./AddItemContainer.css";

const AddItemContainer = (props) => {
  const handleAddItem = (event) => {
    event.preventDefault();
    const item = event.target[0].value;
    props.setState = [...props.state, item];
  };
  return (
    <>
      <AddItem function={handleAddItem} />
    </>
  );
};
