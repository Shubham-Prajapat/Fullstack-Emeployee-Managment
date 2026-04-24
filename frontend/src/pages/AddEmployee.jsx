import { useState } from "react";
import api from "../services/api";

function AddEmployee() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    position: "",
    salary: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const [message, setMessage] = useState("");

const submit = () => {
  api.post("/", form).then(() => {
    setMessage("Employee Added Successfully ✅");
    setForm({ name:"", email:"", position:"", salary:"" });

    setTimeout(() => setMessage(""), 3000); // hide after 3 sec
  });
};

  return (
    <div className="add-emp">
      {message && <p style={{ color: "green" }}>{message}</p>}
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="position" value={form.position} onChange={handleChange} placeholder="Position" />
      <input name="salary" value={form.salary} onChange={handleChange} placeholder="Salary" />

      <button className="btn" onClick={submit}>Add</button>
    </div>
  );
}

export default AddEmployee;