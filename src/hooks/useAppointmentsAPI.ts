import { useEffect, useState } from "react";
import type { AppointmentData } from "../components/types";

const API_URL = "http://localhost:3000/appointments";

export function useAppointmentsAPI() {
  const [appointments, setAppointments] = useState<AppointmentData[]>([]);

  const fetchAppointments = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setAppointments(data);
  };

  const add = async (appointment: Omit<AppointmentData, "id">) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appointment),
    });

    const data = await response.json();
    setAppointments((prev) => [...prev, data]);
  };

  const remove = async (id: number) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return {
    appointments,
    add,
    remove,
  };
}