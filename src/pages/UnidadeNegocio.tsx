import { useState, useMemo } from "react"
import { useBusinessUnitsAPI } from "@/hooks/useBusinessUnitsAPI"



export default function UnidadeNegocio() {
  const { businessUnits, add, update, remove } = useBusinessUnitsAPI()

  console.log("BUSINESS UNITS:", businessUnits)
  
  const [nome, setNome] = useState("")
  const [cidade, setCidade] = useState("")
  const [search, setSearch] = useState("")
  const [editingId, setEditingId] = useState<number | null>(null)

  const filteredData = useMemo(() => {
  if (!search) return businessUnits

  const s = search.toLowerCase()

  return businessUnits.filter((item) =>
    item.nome.toLowerCase().includes(s)
  )
}, [search, businessUnits])

  const handleSave = async () => {
    if (!nome || !cidade) {
      alert("Preencha todos os campos!")
      return
    }

    if (editingId !== null) {
      await update(editingId, { nome, cidade })
      setEditingId(null)
    } else {
      await add({ nome, cidade })
    }

    setNome("")
    setCidade("")
  }

  const handleEdit = (item: any) => {
    setEditingId(item.id)
    setNome(item.nome)
    setCidade(item.cidade)
  }

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-6">UNIDADE DE NEGÓCIO</h2>

      {/* FORM */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <input
          type="text"
          placeholder="NOME"
          value={nome}
          onChange={(e) => setNome(e.target.value.toUpperCase())}
          className="border px-3 py-2 rounded-lg"
        />

        <input
          type="text"
          placeholder="CIDADE"
          value={cidade}
          onChange={(e) => setCidade(e.target.value.toUpperCase())}
          className="border px-3 py-2 rounded-lg"
        />

        <button
          onClick={handleSave}
          className="bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          {editingId !== null ? "ATUALIZAR" : "INSERIR"}
        </button>
      </div>

      {/* SEARCH */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="PESQUISAR..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded-lg w-full"
        />
      </div>

      {/* TABLE */}
      <div className="overflow-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">NOME</th>
              <th className="p-3 text-left">CIDADE</th>
              <th className="p-3 text-center">AÇÕES</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{item.id}</td>
                <td className="p-3">{item.nome}</td>
                <td className="p-3">{item.cidade}</td>
                <td className="p-3 flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-lg"
                  >
                    EDITAR
                  </button>

                  <button
                    onClick={() => remove(item.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-lg"
                  >
                    EXCLUIR
                  </button>
                </td>
              </tr>
            ))}

            {filteredData.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-500">
                  NENHUM REGISTRO ENCONTRADO
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}