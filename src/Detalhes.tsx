import type { FilmeType } from "./utils/FilmeType";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useClienteStore } from "./context/ClienteContext";

const apiUrl = import.meta.env.VITE_API_URL;

export default function Detalhes() {
  const params = useParams();
  const [filme, setFilme] = useState<FilmeType>();
  const { cliente } = useClienteStore();

  // Estados para avaliação
  const [comentario, setComentario] = useState("");
  const [nota, setNota] = useState(0);
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  // Novo estado: avaliações do filme
  const [avaliacoes, setAvaliacoes] = useState<any[]>([]);

  useEffect(() => {
    async function buscaDados() {
      // Dados do filme
      const response = await fetch(`${apiUrl}/filmes/${params.filmeId}`);
      const dados = await response.json();
      setFilme(dados);

      // Histórico de comentários (somente do filme atual)
      const avaliacoesResponse = await fetch(
        `${apiUrl}/avaliacoes/filme/${params.filmeId}`
      );
      const avaliacoesDados = await avaliacoesResponse.json();
      setAvaliacoes(avaliacoesDados);
    }
    buscaDados();
  }, [params.filmeId]);

  async function enviarAvaliacao() {
    if (!cliente?.id) {
      setMensagem("Você precisa estar logado para avaliar.");
      return;
    }
    if (nota < 1 || nota > 5) {
      setMensagem("Escolha uma nota de 1 a 5.");
      return;
    }

    setEnviando(true);
    try {
      const response = await fetch(`${apiUrl}/avaliacoes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clienteId: cliente.id,
          filmeId: filme?.id,
          comentario,
          nota,
        }),
      });

      if (!response.ok) throw new Error("Erro ao criar avaliação");

      setComentario("");
      setNota(0);
      setMensagem("Avaliação enviada com sucesso!");

      // Atualiza as avaliações depois do envio
      const avaliacoesResponse = await fetch(
        `${apiUrl}/avaliacoes/filme/${params.filmeId}`
      );
      setAvaliacoes(await avaliacoesResponse.json());
    } catch (err) {
      setMensagem("Erro ao enviar avaliação.");
      console.error(err);
    } finally {
      setEnviando(false);
    }
  }

  function mostrarEstrelasSelecionaveis() {
    return [1, 2, 3, 4, 5].map((num) => (
      <span
        key={num}
        className={`cursor-pointer text-2xl ${
          num <= nota ? "text-yellow-400" : "text-gray-400"
        }`}
        onClick={() => setNota(num)}
      >
        ★
      </span>
    ));
  }

  return (
    <div className="flex flex-col items-center p-4">
      <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0">
          {filme?.foto && (
            <img
              src={filme.foto}
              alt={filme.titulo}
              className="w-full max-w-sm rounded-lg shadow-xl"
            />
          )}
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-red-700 dark:text-red-400">
            {filme?.titulo}
          </h1>
          <div className="flex gap-4 mt-2">
            <span className="px-2 py-1 bg-blue-600 text-white text-sm rounded-full">
              {filme?.genero.nome}
            </span>
            <span className="px-2 py-1 bg-gray-200 text-sm rounded-full dark:bg-gray-700 dark:text-white">
              {filme?.duracao} min
            </span>
            <span className="px-2 py-1 bg-gray-200 text-sm rounded-full dark:bg-gray-700 dark:text-white">
              {filme?.ano}
            </span>
          </div>

          <div className="mt-4">
            <h2 className="text-xl font-semibold text-red-600 mb-1">
              Sinopse:
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-justify leading-relaxed">
              {filme?.sinopse}
            </p>
          </div>

          {filme?.tipoAcesso === "PLUS" ? (
            <div className="mt-4 p-4 rounded-lg bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              🎉 Este filme está disponível gratuitamente no <b>Plus</b>!
            </div>
          ) : (
            <p className="mt-3 text-gray-700 dark:text-gray-300">
              <strong>Preço:</strong> R${" "}
              {Number(filme?.preco).toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
              })}
            </p>
          )}

          <div className="mt-6 p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
            <h3 className="text-lg font-semibold mb-2">Deixe sua avaliação</h3>

            {cliente?.id ? (
              <>
                <div className="mb-2">{mostrarEstrelasSelecionaveis()}</div>
                <textarea
                  className="w-full p-2 border rounded-md mb-2 dark:bg-gray-700 dark:text-white"
                  placeholder="Escreva seu comentário..."
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                />
                <button
                  className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition"
                  onClick={enviarAvaliacao}
                  disabled={enviando}
                >
                  {enviando ? "Enviando..." : "Enviar Avaliação"}
                </button>
                {mensagem && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                    {mensagem}
                  </p>
                )}
              </>
            ) : (
              <p className="text-gray-700 dark:text-gray-300">
                Deseja avaliar esse filme?{" "}
                <a href="/login" className="text-blue-600 underline">
                  Faça login
                </a>
                .
              </p>
            )}
          </div>

          {/* Histórico de avaliações */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">
              Avaliações dos usuários
            </h3>

            {avaliacoes.length > 0 ? (
              <div className="space-y-4">
                {avaliacoes.map((av) => (
                  <div
                    key={av.id}
                    className="p-4 border rounded-lg bg-white dark:bg-gray-700 shadow-sm flex justify-between items-start"
                  >
                    <div>
                      <div className="flex items-center mb-1">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <span
                            key={num}
                            className={`text-lg ${
                              num <= av.nota
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {av.cliente?.nome || "Usuário anônimo"}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 mt-1">
                        {av.comentario || "Sem comentário"}
                      </p>
                      {av.createdAt && (
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(av.createdAt).toLocaleDateString("pt-BR")}
                        </p>
                      )}
                    </div>

                    {/* Botão de denúncia */}
                    {cliente?.id && cliente.id !== av.clienteId && (
                      <button
                        className="text-red-500 text-sm hover:underline ml-4"
                        onClick={async () => {
                          if (
                            !confirm(
                              "Tem certeza que deseja denunciar este comentário?"
                            )
                          )
                            return;
                          try {
                            const response = await fetch(
                              `${apiUrl}/avaliacoes/${av.id}/denunciar`,
                              {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" }
                              }
                            )

                            if (!response.ok)
                              throw new Error("Erro ao denunciar comentário");

                            alert("🚩 Denúncia enviada com sucesso!");
                          } catch (err) {
                            console.error("Erro ao denunciar:", err);
                            alert("Erro ao denunciar o comentário.");
                          }
                        }}
                      >
                        🚩 Denunciar
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">
                Nenhuma avaliação ainda. Seja o primeiro a avaliar!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
