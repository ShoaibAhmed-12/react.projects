import React from "react";
import Result from "./components/Result";

function App() {
  const students = [
    { id: 1, name: "Ali", marks: 95 },
    { id: 2, name: "Ahmed", marks: 85 },
    { id: 3, name: "Sara", marks: 75 },
    { id: 4, name: "Ayesha", marks: 65 },
    { id: 5, name: "Usman", marks: 45 },
    { id: 6, name: "Hassan", marks: 55 },
  ];

  return (
    <div>
      <h1>Students Results</h1>

      {students.map((student) => (
        <div key={student.id}>
          <Result student={student} />
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;