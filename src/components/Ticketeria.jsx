import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Ticketeria(){
 const navigate = useNavigate();   
 const tickets = [
    {
      id:"00001",
      nombre:"Errorxd",
      estado:"abierto",
      prioridad:"rojo",
      fecha_Creacion:"12/02/2099",
      id_cliente:"mcamposc9",
      id_Tecnico:"mcamposc10",
      Descripcion:"lorem ipsum",
      Adjunto:"xd.png",
      zona:"magallanes",
      tipo:"informatica"
     
      
    },
    
  ];
  
  return (
    <main className="ticketeria">

      <h1>Sistema de Tickets</h1>

 
          <section>
      <div className="header-tickets">
        <h2>Listado de Tickets</h2>

        <div className="button-container">
          <button 
            type="button"
            className="btn-primario"
            onClick={() => navigate("/Crear")}
          >
            Tickets +
          </button>
        </div>
      </div>
    </section>
      <section className="tickets-container">

        <table>

          <thead> 
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Zona</th>
              <th>Tipo Falla</th>
              <th>Prioridad</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>

            {tickets.map((ticket) => (

              <tr key={ticket.id}>
                <td>
                  {ticket.id === "TK001" ? (
                    <Link to="/TicketPage">
                      {ticket.id}
                    </Link>
                  ) : (
                    ticket.id
                  )}
                </td>
                <td>{ticket.nombre}</td>
                <td>{ticket.zona}</td>
                <td>{ticket.tipo}</td>
                

                <td>
                  <span className={`prioridad ${ticket.prioridad.toLowerCase()}`}>
                    {ticket.prioridad}
                  </span>
                </td>

                <td>{ticket.estado}</td>
             

              </tr>

            ))}

          </tbody>

        </table>

      </section>

    </main>
  );
}

export default Ticketeria