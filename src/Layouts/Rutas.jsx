import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Contacto from "../pages/Contacto"
import  Ticketeria from "../pages/TicketeriaPage"
import TicketeriaPage from '../pages/TicketeriaPage'

function Rutas() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Contacto" element={<Contacto />} />
      <Route path="/TicketeriaPage" element={<TicketeriaPage />} />
    </Routes>
  )
}

export default Rutas
