import { useEffect, useState } from "react";

function Program15() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Update Count</button>
      <p>The browser tab title updates when the count changes.</p>
    </div>
  );
}
export default Program15;
