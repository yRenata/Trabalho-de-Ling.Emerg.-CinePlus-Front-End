import { useEffect, useState } from "react"
import ItemFilme from './components/ItemFilme'
import type { FilmeType } from "../utils/FilmeType"
import { Link } from "react-router-dom"
import { useAdminStore } from "./context/AdminContext"

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminFilmes() {
  const [filmes, setFilmes] = useState<FilmeType[]>([])
  const { admin } = useAdminStore() // item 2: admin store

  useEffect(() => {
    async function getFilmes() {
      try {
        const response = await fetch(`${apiUrl}/filmes`, {
          headers: {
            Authorization: `Bearer ${admin?.token}` // autenticação
          }
        })
        const dados = await response.json()
        setFilmes(dados)
      } catch (err) {
        console.error("Erro ao carregar filmes:", err)
      }
    }
    getFilmes()
  }, [admin])

  const listaFilmes = filmes.map(filme => (
    <ItemFilme 
      key={filme.id} 
      filme={filme} 
      filmes={filmes} 
      setFilmes={setFilmes} 
      admin={admin} 
    />
  ))

  return (
    <div className='m-4 mt-24'>
      <div className='flex justify-between'>
        <h1 className="mb-4 text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl dark:text-white">
          Cadastro de Filmes
        </h1>
        <Link to="/admin/filmes/novo" 
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-bold rounded-lg text-md px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
          Novo Filme
        </Link>
      </div>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Foto</th>
              <th scope="col" className="px-6 py-3">Titulo do Filme</th>
              <th scope="col" className="px-6 py-3">Gênero</th>
              <th scope="col" className="px-6 py-3">Ano</th>
              <th scope="col" className="px-6 py-3">Duração</th> 
              <th scope="col" className="px-6 py-3">TipoAcesso</th> 
              <th scope="col" className="px-6 py-3">Preço R$</th>
              <th scope="col" className="px-6 py-3">Ações</th> 
            </tr>
          </thead>
          <tbody>
            {listaFilmes}
          </tbody>
        </table>
      </div>
    </div>
  )
}
