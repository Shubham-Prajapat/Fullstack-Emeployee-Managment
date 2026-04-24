import { useEffect, useState } from "react";
import api from "../services/api";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  const loadData = () => {
    api.get("/").then(res => setEmployees(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteEmp = (id) => {
    api.delete(`/${id}`).then(() => loadData());
  };

  const editEmp = (emp) => {
    const name = prompt("Enter name", emp.name);
    if (name === null) return;

    const position = prompt("Enter position", emp.position);
    if (position === null) return;

    const salary = prompt("Enter salary", emp.salary);
    if (salary === null) return;

    api.put(`/${emp.id}`, {
      name,
      position,
      salary,
      email: emp.email
    }).then(() => loadData());
  };

  return (
    <div>
      <h2>Employee List</h2>

      <div className="table-wrapper">

        <table className="emp-table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Position</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.position}</td>
                <td>₹ {emp.salary}</td>
                <td>
                  <button className="edit" onClick={() => editEmp(emp)}>Edit</button>
                  <button className="delete" onClick={() => deleteEmp(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          
        {/* Total Row */}
        <tr>
          <td><strong>Total Employees: {employees.length}</strong></td>
          <td><strong>-</strong></td>
          <td>
            <strong>
              ₹ {employees.reduce((total, emp) => total + Number(emp.salary), 0)}
            </strong>
          </td>
          <td></td>
        </tr>
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default EmployeeList;