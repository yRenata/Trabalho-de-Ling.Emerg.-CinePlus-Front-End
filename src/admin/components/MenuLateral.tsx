import { useAdminStore } from "../context/AdminContext"
import { IoExitOutline } from "react-icons/io5"
import { BiSolidDashboard } from "react-icons/bi"
import { FaFilm, FaUsers } from "react-icons/fa"
import { BsStar } from "react-icons/bs"

import { Link, useNavigate } from "react-router-dom"

export function MenuLateral() {
  const navigate = useNavigate()
  const { deslogaAdmin } = useAdminStore()

  function adminSair() {
    if (confirm("Confirma Saída?")) {
      deslogaAdmin()
      navigate("/", { replace: true })
    }
  }

  return (
    <aside
      id="default-sidebar"
      className="fixed mt-24 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0"
      aria-label="Sidebar"
    >
      <div className="h-full px-3 py-4 overflow-y-auto bg-blue-300 dark:bg-gray-800">
        <ul className="space-y-2 font-medium">
          <li>
            <Link to="/admin" className="flex items-center p-2 gap-2">
              <BiSolidDashboard className="text-gray-600 text-2xl" />
              <span>Visão Geral</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/filmes" className="flex items-center p-2 gap-2">
              <FaFilm className="text-gray-600 text-2xl" />
              <span>Cadastro de Filmes</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/clientes" className="flex items-center p-2 gap-2">
              <FaUsers className="text-gray-600 text-2xl" />
              <span>Controle de Clientes</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/avaliacoes" className="flex items-center p-2 gap-2">
              <BsStar className="text-gray-600 text-2xl" />
              <span>Controle de Avaliações</span>
            </Link>
          </li>

          <li>
            <button
              onClick={adminSair}
              className="flex items-center p-2 gap-2 w-full text-left"
            >
              <IoExitOutline className="text-gray-600 text-2xl" />
              <span>Sair do Sistema</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  )
}
