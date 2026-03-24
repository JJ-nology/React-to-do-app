import { useState } from "react";
import Fact from "../../components/Fact/Fact";

const FactContainer = () => {
  const [fact, setFact] = useState("");
  const URL = "https://uselessfacts.jsph.pl/api/v2/facts/today";
  fetch(URL)
    .then((res) => {
      return res.json();
    })
    .then((fact) => {
      setFact(fact.text);
    });

  return (
    <>
      <Fact text={fact} />
    </>
  );
};
export default FactContainer;
