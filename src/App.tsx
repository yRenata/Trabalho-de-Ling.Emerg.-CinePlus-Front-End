import { CardFilme } from "./components/CardFilme"
import { InputPesquisa } from "./components/InputPesquisa"
import type { FilmeType } from "./utils/FilmeType"
import { useEffect, useState } from "react"
import { useClienteStore } from './context/ClienteContext'

const apiUrl = import.meta.env.VITE_API_URL

export default function App() {
  const [filmes, setFilmes] = useState<FilmeType[]>([])
  const { logaCliente } = useClienteStore()

  useEffect(() => {
    async function buscaDados() {
      const response = await fetch(`${apiUrl}/filmes`)
      const dados = await response.json()
//      console.log(dados)
      setFilmes(dados)
    }
    buscaDados()

    async function buscaCliente(id: string) {
      const response = await fetch(`${apiUrl}/clientes/${id}`)
      const dados = await response.json()
      logaCliente(dados)
    }
    if (localStorage.getItem("clienteKey")) {
      const idCliente = localStorage.getItem("clienteKey")
      buscaCliente(idCliente as string)
    }
  }, [])

  const listaFilmes = filmes.map( filme => (
    <CardFilme data={filme} key={filme.id} />
  ))

  return (
    <>
      <InputPesquisa setFilmes={setFilmes} />
      <div className="max-w-7xl mx-auto">
        <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
          Filmes em <span className="underline underline-offset-3 decoration-8 decoration-orange-400 dark:decoration-orange-600">destaque</span>
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {listaFilmes}
        </div>
      </div>
    </>
  )
}