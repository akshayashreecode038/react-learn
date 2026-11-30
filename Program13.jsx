import { useState } from "react";

function Program13() {
  const [name, setName] = useState("");
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
      <p>You entered: {name}</p>
    </div>
  );
}
export default Program13;
