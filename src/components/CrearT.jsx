function CrearT() {


  return (
    <main className="home-page">
      

            <section className="contenido">
                <form className="formulario">
                  <h3>Nuevo ticket</h3>
                  <p>Completa el formulario para crear tu solicitud.</p>

                  <div className="fila">
                    <div>
                      <label htmlFor="nombre">Nombre</label>
                      <input id="nombre" type="text" placeholder="Nombre usuario" />
                    </div>

                    <div>
                      <label htmlFor="tipo">Tipo de falla</label>
                      <select id="tipo">
                        <option>Selecciona el tipo de falla</option>
                        <option>Iluminación</option>
                        <option>Climatización</option>
                        <option>Enchufes</option>
                        <option>informatica</option>
                      </select>
                    </div>
                  </div>

                  <label htmlFor="zona">Zona</label>
                  <select id="zona">
                    <option>Selecciona la zona o área</option>
                    <option>Cajas</option>
                    <option>Pasillo</option>
                    <option>Bodega</option>
                    <option>Entrada</option>
                  </select>
                     <label htmlFor="Sucursal">Sucursal</label>
                  <select id="Sucursal">
                    <option>Seleccione su Sucursal</option>
                    <option>el infierno</option>
                    <option>el tercer impacto</option>
                    <option>la isla de jefrey epstein</option>
                    <option>magallanes</option>
                  </select>

                  <label htmlFor="descripcion">Descripción del problema</label>
                  <textarea
                    id="descripcion"
                    rows="4"
                    placeholder="Describe detalladamente el problema"
                  ></textarea>

                  <label htmlFor="archivo">Adjuntar archivo</label>
                  <input id="archivo" type="file" />

                  <div className="acciones">
                    <button type="reset">Limpiar</button>
                    <button type="submit" className="crear">
                      Crear ticket
                    </button>
                  </div>
                </form>
              


            </section>
          
        </main>
  );
};
   
  


export default CrearT;
