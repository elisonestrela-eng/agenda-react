// src/Components/AppointmentItem.tsx
import * as React from "react";
import type { AppointmentData } from "./types";

interface Props {
  appointment: AppointmentData;
  onRemove: (id: number) => void;
}

const AppointmentItem: React.FC<Props> = ({ appointment, onRemove }) => {
  return (
    <li className="flex justify-between items-center p-2 border rounded mb-2">
      <span>
        {appointment.date} - {appointment.title}
      </span>
      <button
        onClick={() => onRemove(appointment.id)}
        className="text-red-600 hover:text-red-800 font-bold"
      >
        ❌
      </button>
    </li>
  );
};

export default AppointmentItem;