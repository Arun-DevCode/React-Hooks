import React, { useContext } from "react";
import { dataContext } from "./context/dataProvider";

function CompA() {
  const name = useContext(dataContext);

  return <div>{name}</div>;
}

export default CompA;
