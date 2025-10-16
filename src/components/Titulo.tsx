import { Link } from "react-router-dom";
import { useClienteStore } from "../context/ClienteContext";
import { useNavigate } from "react-router-dom";

export default function Titulo() {
  const { cliente, deslogaCliente } = useClienteStore();
  const navigate = useNavigate();

  function clienteSair() {
    if (confirm("Confirma saída do sistema?")) {
      deslogaCliente();
      localStorage.removeItem("clienteKey");
      navigate("/login");
    }
  }

  return (
    <nav className="border-b border-orange-500 bg-orange-400 dark:bg-orange-800 dark:border-orange-700 shadow-md">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/cineplus.png" className="h-12" alt="Logo Cine Plus" />
          <span className="text-2xl font-bold text-white">Cine Plus</span>
        </Link>

        <div>
          {cliente.id ? (
            <div className="flex items-center gap-4">
              <span className="text-white font-medium">{cliente.nome}</span>
              <Link
                to="/minhasAvaliacoes"
                className="py-2 px-4 rounded-md bg-white text-orange-600 font-semibold hover:bg-gray-100 transition"
              >
                Minhas Avaliações
              </Link>
              <button
                onClick={clienteSair}
                className="text-gray-200 hover:text-white font-bold transition"
              >
                Sair
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="py-2 px-4 rounded-md bg-white text-orange-600 font-semibold hover:bg-gray-100 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
