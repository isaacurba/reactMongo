import React, { useState, useEffect } from "react";

const StudentCard = ({ student, onEdit, onDelete }) => {
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState(student || { name: "", email: "", age: "" });

  useEffect(() => {
    setDraft(student || { name: "", email: "", age: "" });
  }, [student]);

  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      {!edit ? (
        <div className="flex justify-between">
          <div>
            <h3 className="text-lg font-semibold">Name: {student.name}</h3>
            <p className="text-slate-600 text-sm">Email: {student.email}</p>
            <p className="text-slate-600 text-sm">Age: {student.age}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setEdit(true)}
              className="border px-3 py-1 text-sm"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(student._id)}
              className="bg-red-600 border px-3 py-1 text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (onEdit) onEdit(draft);
            setEdit(false);
          }}
        >
          <input
            className="border rounded-lg py-1 w-full"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
          <input
            className="border rounded-lg py-1 w-full"
            value={draft.email}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
          />
          <input
            className="border rounded-lg py-1 w-full"
            value={draft.age}
            onChange={(e) => setDraft({ ...draft, age: Number(e.target.value) })}
          />

          <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm ">Save</button>
          <button type="button" onClick={() => setEdit(false)} className="border px-3 py-1 text-sm">Cancel</button>
        </form>
      )}
    </div>
  );
};

export default StudentCard;
