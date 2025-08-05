import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const EmployeeTable = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(stored);
  }, []);

  const handleEdit = (employee, index) => {
    navigate("/form", { state: { employee, index } });
  };

  const handleDelete = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );
    if (!confirmDelete) return;

    const updated = [...employees];
    updated.splice(index, 1);
    setEmployees(updated);
    localStorage.setItem("employees", JSON.stringify(updated));
  };

  const handleAdd = () => {
    navigate("/form");
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Employee List</h2>
        <button className="btn btn-primary" onClick={handleAdd}>
          Add New
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Dept</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Skills</th>
              <th>Password</th>
              <th>Profile URL</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="11" className="text-muted">
                  No employees found.
                </td>
              </tr>
            ) : (
              employees.map((employee, index) => (
                <tr key={index}>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.address}</td>
                  <td>{employee.department}</td>
                  <td>{employee.dob}</td>
                  <td>{employee.gender}</td>
                  <td>{employee.skills.join(", ")}</td>
                  <td>{"*".repeat(employee.password.length)}</td>
                  <td>
                    <a
                      href={employee.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {employee.profileUrl}
                    </a>
                  </td>
                  <td>
                    {employee.imagePreview ? (
                      <img
                        src={employee.imagePreview}
                        alt="Employee"
                        className="img-thumbnail"
                        style={{ height: "60px", width: "60px", objectFit: "cover" }}
                      />
                    ) : (
                      "N/A"
                    )}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(employee, index)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeTable;
