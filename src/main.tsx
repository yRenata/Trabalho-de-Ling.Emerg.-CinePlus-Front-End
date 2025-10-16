import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.tsx'
import Login from './Login.tsx'
import Detalhes from './Detalhes.tsx'
import MinhasAvaliacoes from './MinhasAvaliacoes.tsx' 
import CadCliente from './CadCliente.tsx'

// -------------- Rotas de Admin
import AdminLayout from './admin/AdminLayout.tsx'
import AdminLogin from './admin/AdminLogin.tsx'        
import AdminDashboard from './admin/AdminDashboard.tsx'
import AdminFilmes from './admin/AdminFilmes.tsx'      
import AdminNovoFilme from './admin/AdminNovoFilme.tsx'       
import AdminAvaliacao from './admin/AdminAvaliacao.tsx'
import AdminCliente from './admin/AdminCliente.tsx'

import Layout from './Layout.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const rotas = createBrowserRouter([
  {
    path: "/admin/login",
    element: <AdminLogin />,   // rota do form de login sem o Layout da Área Administrativa
  },
  {
    path: "/admin",
    element: <AdminLayout />,  // layout principal do admin com menus e outlet
    children: [
      { index: true, element: <AdminDashboard /> },          // rota /admin
      { path: "filmes", element: <AdminFilmes /> },          // rota /admin/filmes
      { path: "filmes/novo", element: <AdminNovoFilme /> },  // ...
      { path: "avaliacoes", element: <AdminAvaliacao /> },   // ...
      { path: "clientes", element: <AdminCliente /> },
    ],
  },
  {
    path: '/',
    element: <Layout />,         // Layout das páginas do cliente
    children: [
      { index: true, element: <App /> },
      { path: 'login', element: <Login /> },
      { path: 'detalhes/:filmeId', element: <Detalhes /> },
      { path: 'minhasAvaliacoes', element: <MinhasAvaliacoes /> },
      { path: 'cadCliente', element: <CadCliente /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={rotas} />
  </StrictMode>,
)