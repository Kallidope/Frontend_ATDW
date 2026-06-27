function Admin() {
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
    <main className="admin-page">
      <aside className="admin-menu">
        <div className="admin-title">
          <h2>Bienvenido</h2>
          
        </div>

        <button>Dashboard</button>
        <button>Solucionar problemas</button>
        <button>Registro de comunicaciones</button>
        <button>Tickets asignados</button>
        <button>Historial de tickets</button>
        <button>Reportes</button>


      </aside>

      <section className="admin-main">
        <header>
          <h1>Dashboard</h1>
          <p>Resumen general del sistema de tickets.</p>
        </header>

        <section className="admin-stats">
          <article><strong>46</strong><p>Total tickets</p></article>
          <article><strong>12</strong><p>Abiertos</p></article>
          <article><strong>8</strong><p>En progreso</p></article>
          <article><strong>26</strong><p>Resueltos</p></article>
        </section>

        <section className="admin-graficos">
          <article>
            <h3>Tickets por estado</h3>
            <div className="bar-chart">
              <span style={{ height: "45%" }}>12</span>
              <span style={{ height: "30%" }}>8</span>
              <span style={{ height: "75%" }}>26</span>
              <span style={{ height: "20%" }}>2</span>
            </div>
          </article>

          <article>
            <h3>Tickets por prioridad</h3>
            <p><span className="baja"></span>Baja: 14</p>
            <p><span className="media"></span>Media: 18</p>
            <p><span className="alta"></span>Alta: 10</p>
            <p><span className="critica"></span>Crítica: 4</p>
          </article>
        </section>

        <section className="admin-tabla">
          <h3>Tickets asignados</h3>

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
      </section>
    </main>
  );
}

export default Admin;