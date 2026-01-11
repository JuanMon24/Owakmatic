import { Route, Routes } from 'react-router-dom'
import { routes } from './utils/routes'
import Home from './pages/home/Home'
import Admin from './pages/admin/Admin'
import ModulesAdmin from './pages/admin/ModulesAdmin'

const App = () => {
  console.log('🚀 Desarrollado con ❤️ por {ERROR500} para OWAK. 🚀')
  return (
    <>
      <Routes>
        <Route path={routes.home} element={<Home/>} />
        <Route path={routes.admin.modules} element={<ModulesAdmin/>} />
        <Route path="/admin/:admin" element={<Admin/>} />
      </Routes>
    </>
  )
}

export default App