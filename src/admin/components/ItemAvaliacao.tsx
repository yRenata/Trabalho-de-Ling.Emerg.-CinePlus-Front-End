import { TiDeleteOutline } from "react-icons/ti"
import { FaRegEdit } from "react-icons/fa"
import type { AvaliacaoType } from "../../utils/AvaliacaoType"
import { useAdminStore } from "../context/AdminContext"

interface ItemAvaliacaoProps {
  avaliacao: AvaliacaoType
  avaliacoes: AvaliacaoType[]
  setAvaliacoes: React.Dispatch<React.SetStateAction<AvaliacaoType[]>>
  admin:any
}

const apiUrl = import.meta.env.VITE_API_URL

export default function ItemAvaliacao({ avaliacao, avaliacoes, setAvaliacoes }: ItemAvaliacaoProps) {
  const { admin } = useAdminStore()

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${admin.token}`,
  }

  const excluirAvaliacao = async () => {
    if (!confirm("Confirma exclusão do comentário?")) return

    try {
      const response = await fetch(`${apiUrl}/avaliacoes/${avaliacao.id}`, {
        method: "DELETE",
        headers,
      })

      if (!response.ok) throw new Error("Falha ao excluir")

      setAvaliacoes(avaliacoes.filter(a => a.id !== avaliacao.id))
      alert("Comentário excluído com sucesso")
    } catch (err) {
      console.error(err)
      alert("Erro ao excluir comentário")
    }
  }

  const responderAvaliacao = async () => {
    const resposta = prompt("Resposta do Admin para o comentário:")
    if (!resposta?.trim()) return

    try {
      const response = await fetch(`${apiUrl}/avaliacoes/${avaliacao.id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ resposta }),
      })

      if (!response.ok) throw new Error("Falha ao responder")

      setAvaliacoes(
        avaliacoes.map(a => (a.id === avaliacao.id ? { ...a, resposta } : a))
      )
    } catch (err) {
      console.error(err)
      alert("Erro ao responder comentário")
    }
  }

  return (
    <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
        <img className="w-48" src={avaliacao.filme.foto} alt="Foto do Filme" />
      </th>
      <td className="px-6 py-4">{avaliacao.clienteId}</td>
      <td className="px-6 py-4">{avaliacao.nota}</td>
      <td className="px-6 py-4">{avaliacao.comentario}</td>
      <td className="px-6 py-4 flex items-center gap-3">
        {avaliacao.resposta ? (
          <span className="text-green-600 font-semibold flex items-center gap-1">
            <img src="/ok.png" alt="Ok" className="w-6 h-6" /> Respondido
          </span>
        ) : (
          <>
            <TiDeleteOutline
              className="text-3xl text-red-600 cursor-pointer"
              title="Excluir"
              onClick={excluirAvaliacao}
            />
            <FaRegEdit
              className="text-3xl text-yellow-600 cursor-pointer"
              title="Responder"
              onClick={responderAvaliacao}
            />
          </>
        )}
      </td>
    </tr>
  )
}
