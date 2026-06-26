function TicketeriaPage() {
  const tickets = [
    ["#TK-2024-0029", "Falla en iluminación - Pasillo 3", "Media", "Abierto"],
    ["#TK-2024-0028", "Error en sistema de aire - Sala 2", "Alta", "En progreso"],
    ["#TK-2024-0026", "Enchufe dañado - Oficina 5", "Media", "Abierto"],
    ["#TK-2024-0024", "Pintura en mal estado - Lobby", "Baja", "En progreso"],
  ];

  return (
    <main className="admin-page">
      <aside className="admin-menu">
        <div className="admin-title">
          <h2>ADMIN<br />TÉCNICO</h2>
          <p>Panel y gestión</p>
        </div>

        <button>Dashboard</button>
        <button>Solucionar problemas</button>
        <button>Registro de comunicaciones</button>
        <button>Tickets asignados</button>
        <button>Historial de tickets</button>
        <button>Reportes</button>

        <button className="btn-volver" onClick={() => window.history.back()}>
          Volver
        </button>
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
                <th>Título</th>
                <th>Prioridad</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              {tickets.map((t) => (
                <tr key={t[0]}>
                  <td>{t[0]}</td>
                  <td>{t[1]}</td>
                  <td>{t[2]}</td>
                  <td>{t[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </section>
    </main>
  );
}

export default TicketeriaPage;