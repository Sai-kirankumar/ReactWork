import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const EmployeeForm = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    address: "",
    gender: "",
    department: "",
    dob: "",
    image: null,
    skills: [],
    password: "",
    profileUrl: "",
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    if (location.state?.employee) {
      setEmployee(location.state.employee);
      setImagePreview(location.state.employee.imagePreview || null);
      setEditIndex(location.state.index);
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setEmployee((prev) => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value),
      }));
    } else if (name === "image") {
      const file = e.target.files[0];
      setImagePreview(URL.createObjectURL(file));
      setEmployee((prev) => ({ ...prev, image: file }));
    } else {
      setEmployee((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleReset = () => {
    setEmployee({
      name: "",
      email: "",
      address: "",
      gender: "",
      department: "",
      dob: "",
      image: null,
      skills: [],
      password: "",
      profileUrl: "",
    });
    setImagePreview(null);
    setEditIndex(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    if (editIndex !== null) {
      employees[editIndex] = { ...employee, imagePreview };
    } else {
      employees.push({ ...employee, imagePreview });
    }

    localStorage.setItem("employees", JSON.stringify(employees));
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4 fw-bold">Employee Registration Form</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name:</label>
                <input
                  name="name"
                  className="form-control"
                  value={employee.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email:</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={employee.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Address:</label>
                <textarea
                  name="address"
                  className="form-control"
                  value={employee.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Gender:</label>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="gender"
                    value="Male"
                    onChange={handleChange}
                    checked={employee.gender === "Male"}
                  />
                  <label className="form-check-label">Male</label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="gender"
                    value="Female"
                    onChange={handleChange}
                    checked={employee.gender === "Female"}
                  />
                  <label className="form-check-label">Female</label>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Department:</label>
                <select
                  name="department"
                  className="form-select"
                  value={employee.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Engineering">Engineering</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Date of Birth:</label>
                <input
                  type="date"
                  name="dob"
                  className="form-control"
                  value={employee.dob}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Skills:</label>
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    value="React"
                    checked={employee.skills.includes("React")}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">React</label>
                </div>
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    value="Node"
                    checked={employee.skills.includes("Node")}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">Node</label>
                </div>
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    value="Node"
                    checked={employee.skills.includes("Csharp")}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">Csharp</label>
                </div>
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    value="Node"
                    checked={employee.skills.includes("FullStack")}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">FullStack</label>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Password:</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={employee.password}
                  onChange={handleChange}
                />
              </div>


              <div className="mb-3">
                <label className="form-label">Profile URL:</label>
                <input
                  type="url"
                  name="profileUrl"
                  className="form-control"
                  value={employee.profileUrl}
                  onChange={handleChange}
                />
              </div>


              <div className="mb-3">
                <label className="form-label">Upload Image:</label>
                <input
                  type="file"
                  name="image"
                  className="form-control"
                  onChange={handleChange}
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="img-thumbnail mt-2"
                    height="80"
                    width="80"
                  />
                )}
              </div>


              <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
                <button type="button" onClick={handleReset} className="btn btn-secondary">
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;
