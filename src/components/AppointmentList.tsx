// src/Components/AppointmentList.tsx
import * as React from "react";
import AppointmentItem from "./AppointmentItem";
import type { AppointmentData } from "./types";

interface Props {
  appointments: AppointmentData[];
  removeAppointment: (id: number) => void;
}

const AppointmentList: React.FC<Props> = ({ appointments, removeAppointment }) => {
  if (appointments.length === 0) return <p>Nenhum compromisso cadastrado</p>;

  return (
    <ul>
      {appointments.map((app) => (
        <AppointmentItem
          key={app.id}
          appointment={app}
          onRemove={removeAppointment}
        />
      ))}
    </ul>
  );
};

export default AppointmentList;