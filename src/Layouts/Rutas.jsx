import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Contacto from "../pages/Contacto";
import TicketeriaPage from "../pages/TicketeriaPage";
import TicketPage from "../pages/TicketPage";
import CrearTicketPage from "../pages/CrearTicketPage";

function Rutas() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Contacto" element={<Contacto />} />
      <Route path="/TicketeriaPage" element={<TicketeriaPage />} />
      <Route path="/TicketPage" element={<TicketPage />} />
      <Route path="/CrearTicketPage" element={<CrearTicketPage />} />
    </Routes>
  );
}

export default Rutas;