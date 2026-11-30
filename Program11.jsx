import { useState } from "react";

function Program11() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  return (
    <div>
      <input type="number" value={a} onChange={(e) => setA(e.target.value)} placeholder="First number" />
      <input type="number" value={b} onChange={(e) => setB(e.target.value)} placeholder="Second number" />
      <h3>Sum: {(Number(a) || 0) + (Number(b) || 0)}</h3>
    </div>
  );
}
export default Program11;
