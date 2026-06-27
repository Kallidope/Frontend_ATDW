import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <main className="login-container">
      <div className="login-box">
        <h2>Inicio de sesión</h2>

        <form >
          <div className="form-group">
            <label>Correo</label>
            <input type="email" />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input type="password" />
          </div>

          <button onClick={() => navigate("/DefaultPage")} type="submit" className="btn-primario">
            Iniciar sesión
          </button>
          <button onClick={() => navigate("/AdminPage")}>Ingresar como Admin</button>
        </form>
      </div>
    </main>
  );
}

export default Login;