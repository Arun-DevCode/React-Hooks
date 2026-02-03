import React, { useContext } from "react";
import { dataContext } from "./context/dataProvider";

function Profile() {
  const name = useContext(dataContext);
  return (
    <div>
      <h1>{name}</h1>
    </div>
  );
}

export default Profile;
