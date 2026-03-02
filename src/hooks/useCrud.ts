import { useEffect, useState } from "react"
import axios from "axios"

const API_URL = "http://localhost:3000"

export function useCrud<T>(endpoint: string) {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_URL}/${endpoint}`)
      setData(response.data)
      setError(null)
    } catch (err) {
      setError("Erro ao carregar dados")
    } finally {
      setLoading(false)
    }
  }

  const create = async (item: T) => {
    await axios.post(`${API_URL}/${endpoint}`, item)
    fetchData()
  }

  const update = async (id: number | string, item: T) => {
    await axios.put(`${API_URL}/${endpoint}/${id}`, item)
    fetchData()
  }

  const remove = async (id: number | string) => {
    await axios.delete(`${API_URL}/${endpoint}/${id}`)
    fetchData()
  }

  useEffect(() => {
    fetchData()
  }, [endpoint])

  return {
    data,
    loading,
    error,
    create,
    update,
    remove,
    refresh: fetchData,
  }
}