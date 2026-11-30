function Program12() {
  const fruits = ["Apple", "Banana", "Mango", "Orange"];
  return (
    <ul>
      {fruits.map((fruit, index) => <li key={index}>{fruit}</li>)}
    </ul>
  );
}
export default Program12;
