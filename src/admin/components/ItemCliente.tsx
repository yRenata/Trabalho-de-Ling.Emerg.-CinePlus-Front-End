import { TiDeleteOutline } from "react-icons/ti"
import { FaRegEdit } from "react-icons/fa"
import type { ClienteType } from "../../utils/ClienteType"
import { useAdminStore } from "../context/AdminContext"

interface ItemClientesProps {
  cliente: ClienteType
  clientes: ClienteType[]
  setClientes: React.Dispatch<React.SetStateAction<ClienteType[]>>
}

const apiUrl = import.meta.env.VITE_API_URL

export default function ItemClientes({ cliente, clientes, setClientes }: ItemClientesProps) {
  const { admin } = useAdminStore()

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${admin.token}`,
  }

  const excluirCliente = async () => {
    if (!confirm("Confirma exclusão do cliente?")) return

    try {
      const response = await fetch(`${apiUrl}/clientes/${cliente.id}`, {
        method: "DELETE",
        headers,
      })

      if (!response.ok) throw new Error("Erro ao excluir cliente")

      setClientes(clientes.filter(c => c.id !== cliente.id))
      alert("Cliente excluído com sucesso")
    } catch (err) {
      console.error(err)
      alert("Erro ao excluir cliente")
    }
  }

  const editarCliente = async () => {
    const novoNome = prompt("Digite o novo nome do cliente:", cliente.nome)
    if (!novoNome?.trim()) return

    try {
      const response = await fetch(`${apiUrl}/clientes/${cliente.id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ nome: novoNome }),
      })

      if (!response.ok) throw new Error("Erro ao atualizar cliente")

      setClientes(
        clientes.map(c => (c.id === cliente.id ? { ...c, nome: novoNome } : c))
      )
    } catch (err) {
      console.error(err)
      alert("Erro ao atualizar cliente")
    }
  }

  return (
    <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
      <td className="px-6 py-4">{cliente.nome}</td>
      <td className="px-6 py-4">{cliente.email}</td>
      <td className="px-6 py-4 flex items-center gap-3">
        <TiDeleteOutline
          className="text-3xl text-red-600 cursor-pointer"
          title="Excluir"
          onClick={excluirCliente}
        />
        <FaRegEdit
          className="text-3xl text-yellow-600 cursor-pointer"
          title="Editar"
          onClick={editarCliente}
        />
      </td>
    </tr>
  )
}
