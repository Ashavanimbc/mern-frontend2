import React, { useEffect, useState } from "react";
import axios from "axios";
//axios.defaults.adapter = require("axios/lib/adapters/xhr");

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://backend22-bmzxf81q.b4a.run/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee List</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>First</th>
            <th>Last</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Hire Date</th>
            <th>Job</th>
            <th>Salary</th>
            <th>Dept</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, index) => (
            <tr key={index}>
              <td>{u.EMPLOYEE_ID}</td>
              <td>{u.FIRST_NAME}</td>
              <td>{u.LAST_NAME}</td>
              <td>{u.EMAIL}</td>
              <td>{u.PHONE_NUMBER}</td>
              <td>{u.HIRE_DATE}</td>
              <td>{u.JOB_ID}</td>
              <td>{u.SALARY}</td>
              <td>{u.DEPARTMENT_ID}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
