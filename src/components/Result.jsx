
import Pass from "./Pass";
import Fail from "./Fail";

export default function Result({ student }) {
  const { name, marks } = student;

  let grade = "";

  if (marks >= 90) {
    grade = "A";
  } else if (marks >= 80) {
    grade = "B";
  } else if (marks >= 70) {
    grade = "C";
  } else if (marks >= 60) {
    grade = "D";
  } else if (marks >= 50) {
    grade = "E";
  } else {
    grade = "F";
  }

  if (marks >= 50) {
    return <Pass name={name} marks={marks} grade={grade} />;
  } else {
    return <Fail name={name} marks={marks} grade={grade} />;
  }
}

// export default Result;
