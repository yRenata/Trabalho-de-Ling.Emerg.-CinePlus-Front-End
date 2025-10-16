import { Toaster } from 'sonner'
import Titulo from './components/Titulo.tsx'
import { Outlet } from 'react-router-dom'

//Fixo em todas as págs renderizando 
export default function Layout() {
  return (
    <>
      <Titulo />
      <Outlet />
      <Toaster richColors position='top-center'/>
    </>
  )
}
