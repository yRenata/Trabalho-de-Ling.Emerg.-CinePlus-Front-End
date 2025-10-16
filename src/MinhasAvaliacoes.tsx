import './MinhasAvaliacoes.css'
import { useEffect, useState } from "react"
import { useClienteStore } from "./context/ClienteContext"
import type { AvaliacaoType } from "./utils/AvaliacaoType"

const apiUrl = import.meta.env.VITE_API_URL

export default function MinhasAvaliacoes() {
  const [avaliacoes, setAvaliacoes] = useState<AvaliacaoType[]>([])
  const { cliente } = useClienteStore()

  useEffect(() => {
    async function buscaDados() {
      const response = await fetch(`${apiUrl}/avaliacoes/cliente/${cliente.id}`)
      const dados = await response.json()
      setAvaliacoes(dados)
    }
    buscaDados()
  }, [cliente.id])

  // para retornar apenas a data do campo no banco de dados
  // 2024-10-10T22:46:27.227Z => 10/10/2024
  function dataDMA(data?: string) {
  if (!data) return "Data não informada";
  try {
    return new Date(data).toLocaleDateString("pt-BR");
  } catch {
    return "Data inválida";
  }
}

  const avaliacoesTable = avaliacoes.map(avaliacao => (
    <tr key={avaliacao.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
        <p><b>{avaliacao.filme.genero.nome} - {avaliacao.filme.titulo}</b></p>
        <p className='mt-3'>Ano: {avaliacao.filme.ano} - R$: {avaliacao.filme.preco ? Number(avaliacao.filme.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 }) : "PLUS"}</p>
        <p className='mt-1'>
          {[1,2,3,4,5].map(n => (
            <span key={n} className={n <= avaliacao.nota ? "text-yellow-400" : "text-gray-400"}>
              ★
            </span>
          ))}
        </p>
      </th>
      <td className="px-6 py-4">
        <img src={avaliacao.filme.foto} className="fotofilme" alt={`Foto do filme ${avaliacao.filme.titulo}`} />
      </td>
      <td className="px-6 py-4">
        <p><b>{avaliacao.comentario}</b></p>
        <p><i>Enviado em: {dataDMA(avaliacao.createdAt)}</i></p>
      </td>
      <td className="px-6 py-4">
        {avaliacao.resposta ? (
          <>
            <p><b>{avaliacao.resposta}</b></p>
            <p><i>Respondido em: {dataDMA(avaliacao.updatedAt as string)}</i></p>
          </>
        ) : (
          <i>Aguardando...</i>
        )}
      </td>
    </tr>
  ))

  return (
    <section className="max-w-7xl mx-auto">
      <h1 className="mb-6 mt-4 text-3xl font-extrabold leading-none tracking-tight text-gray-900 md:text-4xl lg:text-5xl dark:text-white">
        Listagem de <span className="underline underline-offset-3 decoration-8 decoration-orange-400 dark:decoration-orange-600">Minhas Avaliações</span>
      </h1>

      {avaliacoes.length === 0 ? (
        <h2 className="mb-4 mt-10 text-3xl font-extrabold leading-none tracking-tight text-gray-900 md:text-4xl dark:text-white">
          &nbsp;&nbsp; Ah... Você ainda não fez avaliações para os nossos filmes. 🙄
        </h2>
      ) : (
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Filme</th>
              <th scope="col" className="px-6 py-3">Foto</th>
              <th scope="col" className="px-6 py-3">Avaliação</th>
              <th scope="col" className="px-6 py-3">Resposta</th>
            </tr>
          </thead>
          <tbody>
            {avaliacoesTable}
          </tbody>
        </table>
      )}
    </section>
  )
}