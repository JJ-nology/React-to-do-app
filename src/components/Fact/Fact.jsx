import "./Fact.css";
const Fact = ({ text }) => {
  return (
    <div id="text">
      <p>
        <span>Fun fact: </span>
        {text}
      </p>
    </div>
  );
};
export default Fact;
