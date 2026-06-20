import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    navigate("/TicketeriaPage");
  };

  return (
    <main className="login-container">
      <div className="login-box">
        <h2>Inicio de sesión</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Correo</label>
            <input type="email" />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input type="password" />
          </div>

          <button type="submit" className="btn-primario">
            Iniciar sesión
          </button>
        </form>
      </div>
    </main>
  );
}

export default Login;