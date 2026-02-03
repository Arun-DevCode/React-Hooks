// import React, { useEffect, useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);
//   const [isValid, setIsValid] = useState(false);

//   // To get value
//   useEffect(() => {
//     console.log("Initial Mount Added.");
//     setIsValid(!isValid);
//   }, [count]);

//   return (
//     <div>
//       <h1>Welcome To Life cycle of React Hooks</h1>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increment</button>

//       {isValid && <h1>I'm Mounted</h1>}
//     </div>
//   );
// }

// export default App;

import React from "react";
import CompA from "./CompA";
import Profile from "./Profile";

function App() {
  return (
    <div>
      <CompA />
      <Profile />
    </div>
  );
}

export default App;
