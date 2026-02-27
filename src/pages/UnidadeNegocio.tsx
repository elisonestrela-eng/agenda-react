import { useState, useEffect } from "react"
import { useCrud } from "@/hooks/useCrud"
import Layout from "@/components/Layout"

type BusinessUnit = {
  id?: number
  Und_Neg_Codigo: string
  Und_Neg_Nome: string
}

export default function UnidadeNegocio() {
  const { data, create, update, remove } = useCrud<BusinessUnit>("businessUnits")
  const [codigo, setCodigo] = useState("")
  const [nome, setNome] = useState("")
  const [search, setSearch] = useState("")
  const [editingId, setEditingId] = useState<number | null>(null)
  const [filteredData, setFilteredData] = useState<BusinessUnit[]>([])

  useEffect(() => {
    if (!search) {
      setFilteredData(data)
    } else {
      const s = search.toLowerCase()
      setFilteredData(
        data.filter(
          (d) =>
            d.Und_Neg_Codigo.toLowerCase().includes(s) ||
            d.Und_Neg_Nome.toLowerCase().includes(s)
        )
      )
    }
  }, [search, data])

  const handleSave = () => {
    if (!codigo || !nome) {
      alert("Preencha todos os campos!")
      return
    }

    if (codigo !== codigo.toUpperCase() || nome !== nome.toUpperCase()) {
      alert("Digite tudo em maiúsculas!")
      return
    }

    if (editingId !== null) {
      update(editingId, { Und_Neg_Codigo: codigo, Und_Neg_Nome: nome })
      setEditingId(null)
    } else {
      create({ Und_Neg_Codigo: codigo, Und_Neg_Nome: nome })
    }

    setCodigo("")
    setNome("")
  }

  const handleEdit = (item: BusinessUnit) => {
    setEditingId(item.id!)
    setCodigo(item.Und_Neg_Codigo)
    setNome(item.Und_Neg_Nome)
  }

  return (
    <Layout>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Unidade de Negócio</h2>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Código"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value.toUpperCase())}
            className="border px-2 py-1 rounded flex-1"
          />
          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value.toUpperCase())}
            className="border px-2 py-1 rounded flex-2"
          />
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white px-4 py-1 rounded"
          >
            {editingId !== null ? "Atualizar" : "Inserir"}
          </button>
        </div>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Pesquisar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-2 py-1 rounded w-full"
          />
        </div>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-2 py-1 text-left">Código</th>
              <th className="border px-2 py-1 text-left">Nome</th>
              <th className="border px-2 py-1 text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="border px-2 py-1">{item.Und_Neg_Codigo}</td>
                <td className="border px-2 py-1">{item.Und_Neg_Nome}</td>
                <td className="border px-2 py-1 flex gap-1 justify-center">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-yellow-400 px-2 py-1 rounded text-white"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => remove(item.id!)}
                    className="bg-red-500 px-2 py-1 rounded text-white"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center py-2">
                  Nenhum registro encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  )
}