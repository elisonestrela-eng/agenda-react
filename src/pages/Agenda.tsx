// src/Pages/Agenda.tsx
import * as React from "react";
import AddAppointment from "../components/AddAppointment";
import AppointmentList from "../components/AppointmentList";
import { useAppointmentsAPI } from "../hooks/useAppointmentsAPI";

const Agenda: React.FC = () => {
  const { appointments, add, remove } = useAppointmentsAPI();

  return (
    <div className="p-4 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Agenda</h1>
      <AddAppointment addAppointment={add} />
      <AppointmentList
        appointments={appointments}
        removeAppointment={remove}
      />
    </div>
  );
};

export default Agenda;