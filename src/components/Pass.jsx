
export default function Pass({ name, marks, grade }) {
    return (
      <div>
        <h3>Student Name: {name}</h3>
        <p>Marks: {marks}</p>
        <p>Grade: {grade}</p>
        <h4 style={{ color: "green" }}>Status: PASS</h4>
      </div>
    );
  }
  
  // export default Pass;
  