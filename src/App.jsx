
import { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([
    {
      name: "Rahul Sharma",
      id: "EMP101",
      department: "IT",
      gender: "Male",
      phone: "9876543210",
      localAddress: "Kolkata",
      permanentAddress: "Howrah"
    },
    {
      name: "Priya Das",
      id: "EMP102",
      department: "HR",
      gender: "Female",
      phone: "9876543211",
      localAddress: "Salt Lake",
      permanentAddress: "Bardhaman"
    }
  ]);

  const [form, setForm] = useState({
    name: "",
    id: "",
    department: "",
    gender: "",
    phone: "",
    localAddress: "",
    permanentAddress: ""
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);

  // Handle Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update Employee
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setEmployees(employees.map((emp) =>
        emp.id === editId ? form : emp
      ));
      setEditId(null);
    } else {
      if (employees.some((emp) => emp.id === form.id)) {
        alert("Employee ID already exists!");
        return;
      }
      setEmployees([...employees, form]);
    }

    setForm({
      name: "",
      id: "",
      department: "",
      gender: "",
      phone: "",
      localAddress: "",
      permanentAddress: ""
    });
  };

  // Edit Employee
  const handleEdit = (emp) => {
    setForm({ ...emp });
    setEditId(emp.id);
  };

  // Delete Employee
  const handleDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
    if (editId === id) {
      setEditId(null);
      setForm({
        name: "",
        id: "",
        department: "",
        gender: "",
        phone: "",
        localAddress: "",
        permanentAddress: ""
      });
    }
  };

  // Search and Filter
  const filteredEmployees = employees.filter((emp) =>
    (emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toLowerCase().includes(search.toLowerCase())) &&
    (filter === "All" || emp.department === filter)
  );

  return (
    <>
      <header className="header">
        <h2>EmployeeHub</h2>
        <p>Employee Management System</p>
      </header>

      <main className="container">
        <h1>Employee Directory</h1>

        <div className="count">
          Total Employees: {employees.length}
        </div>

        {/* Employee Form */}
        <form className="employee-form" onSubmit={handleSubmit}>
          <h2>{editId ? "Edit Employee" : "Add Employee"}</h2>

          <input name="name" placeholder="Employee Name"
            value={form.name} onChange={handleChange} required />

          <input name="id" placeholder="Employee ID"
            value={form.id} onChange={handleChange}
            required disabled={!!editId} />

          <select name="department" value={form.department}
            onChange={handleChange} required>
            <option value="">Select Department</option>
            <option>IT</option>
            <option>HR</option>
            <option>Finance</option>
            <option>Marketing</option>
          </select>

          <select name="gender" value={form.gender}
            onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input name="phone" placeholder="Phone Number"
            value={form.phone} onChange={handleChange} required />

          <input name="localAddress" placeholder="Local Address"
            value={form.localAddress} onChange={handleChange} required />

          <input name="permanentAddress" placeholder="Permanent Address"
            value={form.permanentAddress} onChange={handleChange} required />

          <button type="submit">
            {editId ? "Update Employee" : "Add Employee"}
          </button>

          {editId && (
            <button type="button" className="cancel-btn"
              onClick={() => {
                setEditId(null);
                setForm({
                  name: "", id: "", department: "", gender: "",
                  phone: "", localAddress: "", permanentAddress: ""
                });
              }}>
              Cancel Edit
            </button>
          )}
        </form>

        {/* Search and Filter */}
        <div className="filters">
          <input
            placeholder="Search by name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={filter}
            onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            <option>IT</option>
            <option>HR</option>
            <option>Finance</option>
            <option>Marketing</option>
          </select>
        </div>

        {/* Employee List */}
        <div className="employee-grid">
          {filteredEmployees.map((emp) => (
            <div className="employee-card" key={emp.id}>
              <h3>{emp.name}</h3>
              <p><b>ID:</b> {emp.id}</p>
              <p><b>Department:</b> {emp.department}</p>
              <p><b>Gender:</b> {emp.gender}</p>
              <p><b>Phone:</b> {emp.phone}</p>
              <p><b>Local Address:</b> {emp.localAddress}</p>
              <p><b>Permanent Address:</b> {emp.permanentAddress}</p>

              <button onClick={() => handleEdit(emp)}>Edit</button>
              <button className="delete-btn"
                onClick={() => handleDelete(emp.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>

        {filteredEmployees.length === 0 && (
          <p className="empty">No employees found!</p>
        )}
      </main>

      <footer className="footer">
        © 2026 EmployeeHub | All Rights Reserved
      </footer>
    </>
  );
}

export default App;
