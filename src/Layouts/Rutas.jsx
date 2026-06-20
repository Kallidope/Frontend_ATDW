import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Contacto from "../pages/Contacto"

function Rutas() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Contacto" element={<Contacto />} />
    </Routes>
  )
}

export default Rutas
