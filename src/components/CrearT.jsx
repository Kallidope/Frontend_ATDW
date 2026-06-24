import { useState } from "react";



function CrearT() {
  const [vista, setVista] = useState("inicio");
  const [seccion, setSeccion] = useState("nuevo");

  return (
    <main className="home-page">
      

            <section className="contenido">
              {seccion === "nuevo" && (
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
              )}

              {seccion === "registro" && (
                <section className="registro">
                  <h3>Registro de comunicaciones</h3>

                  <article>
                    <strong>Soporte técnico</strong>
                    <span>06/06/2026 16:20</span>
                    <p>Solicitud recibida. El equipo revisará la información enviada.</p>
                  </article>

                  <article>
                    <strong>Usuario</strong>
                    <span>06/06/2026 16:20</span>
                    <p>Se adjunta evidencia del problema.</p>
                    <small>captura_pantalla.png</small>
                  </article>
                </section>
              )}

              {seccion === "ayuda" && (
                <section className="ayuda-box">
                  <h3>Ayuda</h3>
                  <p>
                    Completa los datos del formulario, describe el problema y adjunta
                    una imagen si es necesario. Luego presiona Crear ticket.
                  </p>
                </section>
              )}
            </section>
          
        </main>
  );
};
   
  


export default CrearT;
