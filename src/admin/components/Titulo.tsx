import { FiUsers } from "react-icons/fi"
import { Link } from "react-router-dom"
import { useAdminStore } from "../context/AdminContext"

export function Titulo() {
  const { admin } = useAdminStore()

  return (
    <nav className="bg-blue-600 border-b border-blue-700 dark:bg-gray-900 fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="flex justify-between items-center max-w-screen-xl mx-auto p-4">
        <Link to="/admin" className="flex items-center space-x-3 rtl:space-x-reverse hover:opacity-90 transition-opacity duration-200">
          <img src="./cineplus.png" className="h-16 w-16 object-contain" alt="Logo Cine Plus" />
          <span className="text-3xl font-semibold text-white dark:text-gray-100">
            Cine Plus: Admin
          </span>
        </Link>

        <div className="flex items-center gap-2 font-bold text-white dark:text-gray-200">
          <FiUsers className="text-xl" />
          <span>{admin.nome}</span>
        </div>
      </div>
    </nav>
  )
}