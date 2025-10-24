import React, { useState } from "react";

const StudentForm = ({ onSubmit = () => {} }) => {
  const [form, setForm] = useState({ name: "", age: "", email: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    if (!form.name) newErrors.name = "Name is required";
    if (!form.age) newErrors.age = "Age is required";
    if (!form.email) newErrors.email = "Email is required";
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({ ...form, age: Number(form.age) });
    setForm({ name: "", age: "", email: "" });
    setErrors({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border bg-white p-4 flex flex-wrap gap-2"
    >
      <input
        name="name"
        type="text"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        className="border rounded-lg px-3 py-2 flex-1"
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        className="border rounded-lg px-3 py-2 flex-1"
      />
      <input
        name="age"
        type="number"
        value={form.age}
        onChange={handleChange}
        placeholder="age"
        className="border rounded-lg px-3 py-2 w-24"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 "
      >
        Add
      </button>
    </form>
  );
};

export default StudentForm;
