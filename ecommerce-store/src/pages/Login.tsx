import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const ok = await signIn(email, password);

    if (!ok) {
      setError("E-mail ou senha inválidos.");
      return;
    }

    navigate("/");
  }

  return (
    <div className="login-wrapper">
      <form className="login-form" onSubmit={handleLogin}>
        <h2 className="login-title">Acessar conta</h2>

        {error && <div className="login-error">{error}</div>}

        <input
          className="input"
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="login-btn">
          Entrar
        </button>

        <p className="login-register">
          Não tem conta? <Link to="/register">Registrar</Link>
        </p>
      </form>
    </div>
  );
}
