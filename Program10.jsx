function Student(props) {
  return <p>{props.name} studies {props.course}.</p>;
}

function Program10() {
  return (
    <div>
      <Student name="Anu" course="Computer Science" />
      <Student name="Ravi" course="Information Technology" />
    </div>
  );
}
export default Program10;
