const API = import.meta.env.VITE_API_URL;

export async function fetchStudent() {
  const response = await fetch(`${API}/students`);
  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }
  return response.json();
}

export async function createStudent(student) {
  const response = await fetch(`${API}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    }, 
    body: JSON.stringify(student),
  });
  return response.json();
}

export async function updateStudent(id, student) {
  const response = await fetch(`${API}/students/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  return response.json();
}

export async function deleteStudent(id) {
  await fetch(`${API}/students/${id}`, {
    method: "DELETE",
  });
}
