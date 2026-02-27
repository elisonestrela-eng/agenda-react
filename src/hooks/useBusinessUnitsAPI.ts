import { useEffect, useState } from "react";

export interface BusinessUnit {
  id: number;
  nome: string;
  cidade: string;
}

const API_URL = "http://localhost:3000/businessUnits";

export function useBusinessUnitsAPI() {
  const [businessUnits, setBusinessUnits] = useState<BusinessUnit[]>([]);

  const fetchBusinessUnits = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setBusinessUnits(data);
  };

  const update = async (id: number, unit: Omit<BusinessUnit, "id">) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...unit }),
  });

  const data = await response.json();

  setBusinessUnits((prev) =>
    prev.map((item) => (item.id === id ? data : item))
  );
};
  const add = async (unit: Omit<BusinessUnit, "id">) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(unit),
    });

    const data = await response.json();
    setBusinessUnits((prev) => [...prev, data]);
  };

  const remove = async (id: number) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setBusinessUnits((prev) =>
      prev.filter((unit) => unit.id !== id)
    );
  };

  useEffect(() => {
    fetchBusinessUnits();
  }, []);

  return {
    businessUnits,
    add,
    remove,
    update,
  };
}