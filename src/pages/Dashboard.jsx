import { useEffect, useState } from "react";

function Dashboard() {

  const [student, setStudent] = useState(null);

  useEffect(() => {
    const storedStudent = localStorage.getItem("student");
    if (storedStudent) {
      setStudent(JSON.parse(storedStudent));
    }
  }, []);

  return (
    <div>
      <h1>
        Welcome {student ? `${student.first_name} ${student.last_name}` : "Student"}
      </h1>
    </div>
  );
}

export default Dashboard;