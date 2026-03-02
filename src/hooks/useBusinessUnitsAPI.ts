import { useEffect, useState } from "react"

export interface BusinessUnit {
  id: number
  nome: string
  cidade: string
}

const API_URL = "http://localhost:3000/unidades"

export function useBusinessUnitsAPI() {
  const [businessUnits, setBusinessUnits] = useState<BusinessUnit[]>([])

  const fetchBusinessUnits = async () => {
    const response = await fetch(API_URL)
    const data = await response.json()

    const normalized = data.map((item: any) => ({
      id: item.und_neg_codigo,
      nome: item.und_neg_nome,
      cidade: item.und_neg_cidade ?? "",
    }))

    setBusinessUnits(normalized)
  }

  const add = async (unit: { nome: string; cidade: string }) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        und_neg_nome: unit.nome,
        und_neg_cidade: unit.cidade,
      }),
    })

    const data = await response.json()

    const normalized = {
      id: data.und_neg_codigo,
      nome: data.und_neg_nome,
      cidade: data.und_neg_cidade,
    }

    setBusinessUnits((prev) => [...prev, normalized])
  }

  const update = async (id: number, unit: { nome: string; cidade: string }) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        und_neg_nome: unit.nome,
        und_neg_cidade: unit.cidade,
      }),
    })

    fetchBusinessUnits()
  }

  const remove = async (id: number) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    })

    setBusinessUnits((prev) =>
      prev.filter((unit) => unit.id !== id)
    )
  }

  useEffect(() => {
    fetchBusinessUnits()
  }, [])

  return {
    businessUnits,
    add,
    update,
    remove,
  }
}