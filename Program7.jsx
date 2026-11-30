import { useState } from "react";

function Program7() {
  const [visible, setVisible] = useState(true);
  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"} Text
      </button>
      {visible && <p>Hello! This text can be hidden.</p>}
    </div>
  );
}
export default Program7;
