import React, { useState, useEffect } from "react";
import StudentCard from "./StudentCard.jsx";
import studentForm from "./StudentForm.jsx";
import {
  fetchStudent,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../lib/api.js";
import StudentForm from "./StudentForm.jsx";

const Home = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchStudent();
        setStudents(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleAdd(student) {
    try {
      const newStudent = await createStudent(student);
      setStudents((prev) => [...prev, newStudent]);
    } catch (error) {
      setError(error.message);
    }
  }

  const handleEdit = async (student) => {
    try {
      const updatedStudent = await updateStudent(student._id, student);
      setStudents((prev) =>
        prev.map((s) => (s._id === updatedStudent._id ? updatedStudent : s))
      );
    } catch (error) {
      setError(error.message);
    }
  };

  async function handleDelete(studentId) {
    try {
      await deleteStudent(studentId);
      setStudents((prev) => prev.filter((s) => s._id !== studentId));
    } catch (error) {
      setError(error.message);
    }
  }
  return (
    <main>
      <StudentForm onSubmit={handleAdd} />
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {students.map(student => <StudentCard key={student._id} student={student} onEdit={handleEdit} onDelete={handleDelete} />)}
    </main>
  );
};

export default Home;
