import { TiDeleteOutline } from "react-icons/ti";
import { FaRegStar } from "react-icons/fa";
import type { FilmeType } from "../../utils/FilmeType";
import { useAdminStore } from "../context/AdminContext";
import type { AdminType } from "../../utils/AdminType";
import { toast } from "sonner";

interface listaFilmeProps {
  filme: FilmeType;
  filmes: FilmeType[];
  setFilmes: React.Dispatch<React.SetStateAction<FilmeType[]>>;
  admin: AdminType;
}

const apiUrl = import.meta.env.VITE_API_URL;

export default function ItemFilme({
  filme,
  filmes,
  setFilmes,
}: listaFilmeProps) {
  const { admin } = useAdminStore();

  async function excluirFilme() {
    if (!admin || admin.nivel == 1) {
      alert("Você não tem permissão para excluir filmes");
      return;
    }

    if (confirm(`Confirma a exclusão do filme "${filme.titulo}"?`)) {
      const response = await fetch(`${apiUrl}/filmes/${filme.id}`, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${admin.token}`,
        },
      });

      if (response.ok) {
        // aceita 200, 204, 201 etc.
        toast.success("Filme excluído com sucesso!")
        setFilmes(filmes.filter((f) => f.id !== filme.id))
      } else {
        toast.error("Erro ao excluir filme...")
      }
    }
  }

  async function alterarDestaque() {
    const response = await fetch(`${apiUrl}/filmes/destacar/${filme.id}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${admin.token}`,
      },
    });

    if (response.status == 200) {
      const filmes2 = filmes.map((x) =>
        x.id == filme.id ? { ...x, destaque: !x.destaque } : x
      );
      setFilmes(filmes2);
    }
  }

  return (
    <tr
      key={filme.id}
      className={`transition-all hover:bg-gray-100 dark:hover:bg-gray-800 ${
        filme.destaque
          ? "bg-yellow-50 dark:bg-yellow-900/20"
          : "bg-white dark:bg-gray-900"
      }`}
    >
      <td className="px-6 py-4 text-center">
        <img
          src={filme.foto}
          alt={`Foto do ${filme.titulo}`}
          className="w-28 h-40 object-cover rounded-md shadow-md mx-auto"
        />
      </td>

      <td className="px-6 py-4 font-semibold text-gray-800 dark:text-gray-100">
        {filme.titulo}
      </td>

      <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
        {filme.genero?.nome || "—"}
      </td>

      <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
        {filme.ano}
      </td>

      <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
        {filme.duracao ? `${filme.duracao} min` : "—"}
      </td>

      <td className="px-6 py-4">
        <span
          className={`px-2 py-1 rounded-full text-xs font-bold ${
            filme.tipoAcesso === "PLUS"
              ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
              : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
          }`}
        >
          {filme.tipoAcesso}
        </span>
      </td>

      <td className="px-6 py-4 font-semibold text-gray-800 dark:text-gray-100">
        {filme.tipoAcesso === "PLUS" ? (
          <span className="text-green-600">Grátis</span>
        ) : (
          `R$ ${Number(filme.preco || 0).toLocaleString("pt-br", {
            minimumFractionDigits: 2,
          })}`
        )}
      </td>

      <td className="px-6 py-4 flex gap-3 items-center justify-center">
        <TiDeleteOutline
          className="text-3xl text-red-600 hover:text-red-800 cursor-pointer transition"
          title="Excluir"
          onClick={excluirFilme}
        />
        <FaRegStar
          className={`text-2xl cursor-pointer transition ${
            filme.destaque
              ? "text-yellow-500"
              : "text-gray-400 hover:text-yellow-400"
          }`}
          title="Destacar"
          onClick={alterarDestaque}
        />
      </td>
    </tr>
  );
}
