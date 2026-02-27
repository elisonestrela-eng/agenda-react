import { useState, useEffect } from "react";

export function useGenericCRUD<T>(endpoint: string) {
  const API_URL = `http://localhost:3000/${endpoint}`;
  const [items, setItems] = useState<T[]>([]);

  const fetchItems = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setItems(data);
  };

  const add = async (item: Omit<T, "id">) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    const data = await res.json();
    setItems((prev) => [...prev, data]);
  };

  const update = async (id: number, item: T) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    fetchItems();
  };

  const remove = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((i: any) => i.id !== id));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return { items, add, update, remove };
}