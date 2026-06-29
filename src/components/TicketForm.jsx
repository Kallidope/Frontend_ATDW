import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Ticket() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [ticket, setTicket] = useState(null);
  const [adjuntos, setAdjuntos] = useState([]);
  const [nombreZona, setNombreZona] = useState("Cargando...");
  const [nombreFalla, setNombreFalla] = useState("Cargando...");
  const [cargando, setCargando] = useState(true);

  const userLogueado = localStorage.getItem("usernameUsuario");
  // CAMBIO 1: Llamamos al email en lugar del ID, que es lo que tu BD necesita
  const emailLogueado = localStorage.getItem("emailUsuario");
  const esTecnico = localStorage.getItem("esTecnico") === "true";

  const mapaPrioridades = {
    1: { texto: "Baja", clase: "verde" },
    2: { texto: "Media", clase: "amarillo" },
    3: { texto: "Alta", clase: "rojo" }
  };

  useEffect(() => {
    fetchTicketData();
  }, [id]);

  const fetchTicketData = async () => {
    try {
      const resTicket = await axios.get(`http://localhost:8000/api/tickets/${id}/`);
      setTicket(resTicket.data);
      const { id_zona_problema, id_falla } = resTicket.data;

      const [resZona, resFalla, resAdjuntos] = await Promise.all([
        axios.get(`http://localhost:8000/api/zonas/${id_zona_problema}/`).catch(() => null),
        axios.get(`http://localhost:8000/api/tipo-falla/${id_falla}/`).catch(() => null),
        axios.get(`http://localhost:8000/api/adjuntos/`).catch(() => ({ data: [] }))
      ]);

      setNombreZona(resZona?.data?.sector || "General");
      setNombreFalla(resFalla?.data?.tipo || "Falla Común");
      setAdjuntos(resAdjuntos.data.filter(a => String(a.id_tickets_id) === String(id)));
      setCargando(false);
    } catch (err) {
      console.error("Error al cargar:", err);
      setCargando(false);
    }
  };

 const handleAccion = async (nuevoEstado, esTomar = false) => {
    try {
      const payload = { estado: nuevoEstado };
      
      // Enviamos el correo (que ya tenemos en localStorage)
      if (esTomar) {
        payload.id_tecnico = localStorage.getItem("emailUsuario");
      }
      
      await axios.patch(`http://localhost:8000/api/tickets/${id}/`, payload);
      alert("Ticket actualizado");
      fetchTicketData(); // Recarga los datos
    } catch (error) {
      console.error(error.response?.data); // Mira esto en la consola si falla
      alert("Error al actualizar.");
    }
  };

  if (cargando) return <p style={{ padding: "30px", textAlign: "center" }}>Cargando ticket...</p>;
  if (!ticket) return <p>Ticket no encontrado.</p>;

  const valorPrioridad = ticket.prioridad ?? 1;
  const infoPrioridad = mapaPrioridades[valorPrioridad] || { texto: "N/A", clase: "" };

  return (
    <div className="ticket-detail-page">
      <aside className="admin-menu">
        <div className="admin-title">
          <h2>Bienvenido</h2>
          <p>{userLogueado}</p>
        </div>
        <button className="btn-regresar" onClick={() => navigate(-1)}>← Volver</button>
      </aside>

      <section className="ticket-main-content">
        <div className="ticket-header-container">
          <h2>Detalle del Ticket #{ticket.id}</h2>
          
          <div className="acciones-tecnico" style={{ marginBottom: "15px" }}>
            {esTecnico && !ticket.id_tecnico && (
              <button onClick={() => handleAccion("En Proceso", true)}>Tomar Ticket</button>
            )}
            {/* CAMBIO 3: Comparamos el técnico del ticket contra el emailLogueado para mostrar el botón Finalizar */}
            {esTecnico && String(ticket.id_tecnico) === String(emailLogueado) && ticket.estado !== "Finalizado" && (
              <button onClick={() => handleAccion("Finalizado")}>Finalizar Ticket</button>
            )}
          </div>
        </div>

        <div className="ticket-info-card">
          <div className="field-group">
            <label>Asunto</label>
            <p style={{ fontSize: "20px", fontWeight: "bold" }}>{ticket.nombre}</p>
          </div>

          <div className="ticket-grid-details">
            <div className="field-group"><label>Zona</label><p>{nombreZona}</p></div>
            <div className="field-group"><label>Tipo</label><p>{nombreFalla}</p></div>
            <div className="field-group"><label>Estado</label><span className="status-badge">{ticket.estado}</span></div>
            
            <div className="field-group">
              <label>Prioridad</label>
              <div className="prioridad-indicator-wrapper">
                <span className={`indicador-dot ${infoPrioridad.clase}`}></span>
                <span>{infoPrioridad.texto}</span>
              </div>
            </div>
          </div>

          <div className="field-group" style={{ marginTop: "15px" }}>
            <label>Descripción</label>
            <div className="description-block">{ticket.descripcion}</div>
          </div>

          {adjuntos.length > 0 && (
            <div className="field-group" style={{ marginTop: "20px" }}>
              <label>Archivos Adjuntos</label>
              <div className="adjuntos-container" style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
                {adjuntos.map((item) => (
                  <a key={item.id} href={item.path} target="_blank" rel="noreferrer">
                    <img src={item.path} alt="Adjunto" style={{ width: "150px", height: "150px", objectFit: "cover", borderRadius: "8px", border: "1px solid #ddd" }} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Ticket;