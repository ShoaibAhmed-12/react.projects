
function Fail({ name, marks, grade }) {
    return (
      <div>
        <h3>Student Name: {name}</h3>
        <p>Marks: {marks}</p>
        <p>Grade: {grade}</p>
        <h4 style={{ color: "red" }}>Status: FAIL</h4>
      </div>
    );
  }
  
  export default Fail;
  