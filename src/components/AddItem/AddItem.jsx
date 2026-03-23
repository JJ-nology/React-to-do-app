import "./AddItem.css";

const AddItem = (props) => {
  return (
    <>
      <input type="text"></input>
      <button onClick={props.function}>+</button>
    </>
  );
};
export default AddItem;
