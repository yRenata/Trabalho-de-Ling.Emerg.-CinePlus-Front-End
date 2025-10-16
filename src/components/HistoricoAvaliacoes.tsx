import { useEffect, useState } from "react"
import ItemAvaliacao from "../admin/components/ItemAvaliacao"
import type { AvaliacaoType } from "../utils/AvaliacaoType"

type Props = {
  filmeId: number
}

const apiUrl = import.meta.env.VITE_API_URL

export default function HistoricoAvaliacoes({ filmeId }: Props) {
  const [avaliacoes, setAvaliacoes] = useState<AvaliacaoType[]>([])

  useEffect(() => {
    const fetchAvaliacoes = async () => {
      try {
        const res = await fetch(`${apiUrl}/filmes/${filmeId}/avaliacoes`)
        const data = await res.json()
        // opcional: ordenar do mais recente para o mais antigo
        data.sort((a: AvaliacaoType, b: AvaliacaoType) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        setAvaliacoes(data)
      } catch (err) {
        console.error("Erro ao carregar avaliações:", err)
      }
    }

    fetchAvaliacoes()
  }, [filmeId])

  if (avaliacoes.length === 0) {
    return <p className="text-gray-500">Nenhuma avaliação ainda.</p>
  }

  return (
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-gray-200 dark:bg-gray-700">
          <th className="px-6 py-4">Filme</th>
          <th className="px-6 py-4">Cliente</th>
          <th className="px-6 py-4">Nota</th>
          <th className="px-6 py-4">Comentário</th>
          <th className="px-6 py-4">Ações</th>
        </tr>
      </thead>
      <tbody>
        {avaliacoes.map(av => (
          <ItemAvaliacao
            key={av.id}
            avaliacao={av}
            avaliacoes={avaliacoes}
            setAvaliacoes={setAvaliacoes}
            admin={null} // se você tiver admin do context, passa aqui
          />
        ))}
      </tbody>
    </table>
  )
}
