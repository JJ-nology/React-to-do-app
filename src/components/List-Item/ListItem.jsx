const ListItem = (props) => {
  return (
    <>
      <input type="checkbox" id={props.id} className="list-item">
        {props.text}
      </input>
      <label for={props.id}>{props.text} </label>
      <button onClick={props.function}></button>
    </>
  );
};
export default ListItem;
