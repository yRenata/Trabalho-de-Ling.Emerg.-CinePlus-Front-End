import { useForm } from "react-hook-form" 
import { toast } from "sonner" 
import { useState, useEffect } from "react" 
import type { GeneroType } from "../utils/GeneroType" 
import { useAdminStore } from "./context/AdminContext" 

const apiUrl = import.meta.env.VITE_API_URL 

type Inputs = {
  titulo: string 
  ano: number 
  preco?: number 
  duracao: number 
  foto: string 
  tipoAcesso: "PLUS" | "PAGO" 
  generoId: number 
  sinopse: string 
  adminId: string 
} 

export default function AdminNovoFilme() {
  const [generos, setGeneros] = useState<GeneroType[]>([]) 
  const { admin } = useAdminStore() 

  const { register, handleSubmit, reset, setFocus } = useForm<Inputs>() 

  useEffect(() => {
    async function getGeneros() {
      const response = await fetch(`${apiUrl}/generos`) 
      const dados = await response.json() 
      setGeneros(dados) 
    }
    getGeneros() 
    setFocus("titulo") 
  }, []) 

  const optionsGenero = generos.map((g) => (
    <option key={g.id} value={g.id}>
      {g.nome}
    </option>
  )) 

  async function incluirFilme(data: Inputs) {
    const novoFilme: Inputs = {
      ...data,
      ano: Number(data.ano),
      duracao: Number(data.duracao),
      preco: data.preco ? Number(data.preco) : undefined,
      foto: data.foto,
      tipoAcesso: data.tipoAcesso,
      generoId: Number(data.generoId),
      sinopse: data.sinopse,
      adminId: admin.id,
    } 

    const response = await fetch(`${apiUrl}/filmes`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${admin.token}`,
      },
      body: JSON.stringify(novoFilme),
    }) 

    if (response.status === 201) {
      toast.success("Filme cadastrado com sucesso!") 
      reset() 
    } else {
      toast.error("Erro no cadastro do filme...") 
    }
  }

  return (
    <>
      <h1 className="mb-4 mt-24 text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl dark:text-white me-56">
        Inclusão de Filmes
      </h1>

      <form className="max-w-xl mx-auto" onSubmit={handleSubmit(incluirFilme)}>
        <div className="mb-3">
          <label
            htmlFor="titulo"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Título
          </label>
          <input
            type="text"
            id="titulo"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
            {...register("titulo")}
          />
        </div>

        <div className="grid gap-6 mb-3 md:grid-cols-2">
          <div className="mb-3">
            <label
              htmlFor="ano"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Ano
            </label>
            <input
              type="number"
              id="ano"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              required
              {...register("ano")}
            />
          </div>
          <div className="mb-3">
            <label
              htmlFor="duracao"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Duração (min)
            </label>
            <input
              type="number"
              id="duracao"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              required
              {...register("duracao")}
            />
          </div>
        </div>

        <div className="mb-3">
          <label
            htmlFor="preco"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Preço (opcional)
          </label>
          <input
            type="number"
            id="preco"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            {...register("preco")}
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="foto"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            URL da Foto
          </label>
          <input
            type="text"
            id="foto"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
            {...register("foto")}
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="tipoAcesso"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Tipo de Acesso
          </label>
          <select
            id="tipoAcesso"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
            {...register("tipoAcesso")}
          >
            <option value="PLUS">PLUS</option>
            <option value="PAGO">PAGO</option>
          </select>
        </div>

        <div className="mb-3">
          <label
            htmlFor="generoId"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Gênero
          </label>
          <select
            id="generoId"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
            {...register("generoId")}
          >
            {optionsGenero}
          </select>
        </div>

        <div className="mb-3">
          <label
            htmlFor="sinopse"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Sinopse
          </label>
          <textarea
            id="sinopse"
            rows={4}
            className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
            {...register("sinopse")}
          ></textarea>
        </div>

        <button
          type="submit"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Incluir
        </button>
      </form>
    </>
  ) 
}
