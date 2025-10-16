import { useEffect, useState } from "react"

const apiUrl = import.meta.env.VITE_API_URL

export default function AdminAvaliacao() {
  const [avaliacoesGerais, setAvaliacoesGerais] = useState<any[]>([])
  const [avaliacoesDenunciadas, setAvaliacoesDenunciadas] = useState<any[]>([])

  useEffect(() => {
    const fetchAvaliacoes = async () => {
      try {
        // 🔹 Busca avaliações normais
        const resGerais = await fetch(`${apiUrl}/avaliacoes`)
        const gerais = await resGerais.json()

        // 🔹 Busca apenas as denunciadas
        const resDenunciadas = await fetch(`${apiUrl}/avaliacoes/denunciadas`)
        const denunciadas = await resDenunciadas.json()

        console.log("💬 Gerais:", gerais)
        console.log("🚨 Denunciadas:", denunciadas)

        setAvaliacoesGerais(gerais)
        setAvaliacoesDenunciadas(denunciadas)
      } catch (err) {
        console.error("❌ Erro ao buscar avaliações:", err)
      }
    }

    fetchAvaliacoes()
  }, [])

  const removerAvaliacao = async (id: number) => {
    if (!window.confirm("Tem certeza que deseja excluir esta avaliação?")) return

    try {
      await fetch(`${apiUrl}/avaliacoes/${id}`, { method: "DELETE" })
      setAvaliacoesGerais((prev) => prev.filter((a) => a.id !== id))
      setAvaliacoesDenunciadas((prev) => prev.filter((a) => a.id !== id))
      alert("Comentário excluído com sucesso.")
    } catch (err) {
      console.error("Erro ao excluir avaliação:", err)
      alert("Erro ao excluir o comentário.")
    }
  }

  const renderAvaliacao = (av: any, isDenunciada = false) => (
    <div
      key={av.id}
      className={`border rounded-lg p-4 shadow-sm ${
        isDenunciada ? "bg-red-50 border-red-400" : "bg-gray-50"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold text-lg">
            🎬 {av.filme?.titulo ?? "Filme desconhecido"}
          </p>
          <p className="text-gray-700 mb-1">
            💬 {av.comentario}{" "}
            {isDenunciada && (
              <span className="text-red-600 font-semibold ml-2">
                🚩 Denunciado
              </span>
            )}
          </p>
          <p className="text-sm text-gray-500">
            👤 {av.cliente?.nome ?? "Usuário"} — ⭐ {av.nota}
          </p>
        </div>
        <button
          onClick={() => removerAvaliacao(av.id)}
          className="text-sm text-red-500 hover:underline"
        >
          Excluir
        </button>
      </div>
    </div>
  )

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Controle de Avaliações
      </h1>

      {/* 💬 Comentários Gerais */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          💬 Comentários Gerais
        </h2>
        <div className="grid gap-4">
          {avaliacoesGerais.length > 0 ? (
            avaliacoesGerais.map((a) => renderAvaliacao(a))
          ) : (
            <p className="text-gray-500 text-center">
              Nenhum comentário geral encontrado.
            </p>
          )}
        </div>
      </section>

      {/* 🚨 Comentários Denunciados */}
      <section>
        <h2 className="text-2xl font-semibold text-red-600 mb-4 flex items-center gap-2">
          🚨 Comentários Denunciados
        </h2>
        <div className="grid gap-4">
          {avaliacoesDenunciadas.length > 0 ? (
            avaliacoesDenunciadas.map((a) => renderAvaliacao(a, true))
          ) : (
            <p className="text-gray-500 text-center">
              Nenhum comentário denunciado no momento.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
