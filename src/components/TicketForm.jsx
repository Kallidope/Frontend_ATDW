function TicketForm() {
  return (
    <main className="ticket-form-page">
      <section className="ticket-top">
        <div className="ticket-user">
          <h2>USUARIO</h2>
          <p>Perfil y cuenta</p>
        </div>

        <div className="ticket-status">
          <div><strong>Estado actual:</strong><p>Pendiente</p></div>
          <div><strong>Creado:</strong><p>06/06/2026 16:20</p></div>
          <div><strong>Última actualización:</strong><p>06/06/2026 16:20</p></div>
          <div><strong>ID del ticket:</strong><p>#TK-2024-00125</p></div>
        </div>
      </section>

      <section className="ticket-body">
        <aside className="ticket-menu">
          <button>Registro de comunicaciones</button>
          <button>Nuevo ticket</button>
          <button>Ayuda</button>
          <button onClick={() => window.history.back()}>Volver</button>
        </aside>

        <form className="ticket-form">
          <h2>Nuevo ticket</h2>
          <p>Completa el formulario para crear tu solicitud.</p>

          <div className="form-row">
            <div>
              <label>Nombre</label>
              <input type="text" placeholder="Nombre usuario" />
            </div>

            <div>
              <label>Tipo de falla</label>
              <select>
                <option>Selecciona el tipo de falla</option>
                <option>Iluminación</option>
                <option>Climatización</option>
                <option>Enchufes</option>
                <option>Puertas</option>
              </select>
            </div>
          </div>

          <label>Zona</label>
          <select>
            <option>Selecciona la zona o área</option>
            <option>Cajas</option>
            <option>Bodega</option>
            <option>Pasillo</option>
            <option>Entrada</option>
          </select>

          <label>Descripción del problema</label>
          <textarea placeholder="Describe detalladamente el problema"></textarea>

          <label>Adjuntar archivo</label>
          <input type="file" />

          <div className="form-buttons">
            <button type="reset">Limpiar</button>
            <button type="submit">Crear ticket</button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default TicketForm;