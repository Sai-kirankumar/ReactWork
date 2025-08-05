import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EmployeeForm from "./Emp/EmployeeForm";
import EmployeeTable from "./Emp/EmployeeTable";
import "./App.css";

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<EmployeeTable />} />
      <Route path="/form" element={<EmployeeForm />} />
    </Routes>
  </Router>
);

export default App;
