import ListItem from "../../components/List-Item/ListItem";
const ToDoListContainer = (props) => {
  return (
    <ListItem
      state={props.state}
      setState={props.setState}
      function={props.function}
    />
  );
};
