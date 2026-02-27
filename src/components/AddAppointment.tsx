// src/Components/AddAppointment.tsx
import * as React from "react";
import { useState } from "react";
import type { AppointmentData } from "./types.d";

interface Props {
  addAppointment: (appointment: Omit<AppointmentData, "id">) => void;
}

const AddAppointment: React.FC<Props> = ({ addAppointment }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;
    addAppointment({ title, date });
    setTitle("");
    setDate("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col sm:flex-row gap-2"
    >
      <input
        type="text"
        placeholder="Compromisso"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 border rounded flex-1"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="p-2 border rounded"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Adicionar
      </button>
    </form>
  );
};

export default AddAppointment;