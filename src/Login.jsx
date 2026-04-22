import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from './firebase'; 
import { signInWithEmailAndPassword } from 'firebase/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const manejarLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("¡Inicio de sesión exitoso!");
      navigate('/muro');
    } catch (error) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        alert("❌ Error: El usuario no ha sido encontrado o la contraseña es incorrecta.");
      } else {
        alert("Hubo un problema al intentar entrar.");
      }
    }
  };

  return (
    <div style={containerStyle}>
      <form style={cardStyle} onSubmit={manejarLogin}>
        <h2>Iniciar Sesión</h2>
        <input type="email" placeholder="Correo" style={inputStyle} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Clave" style={inputStyle} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" style={btnPrimary}>Entrar</button>
        <p onClick={() => navigate('/registro')} style={{cursor:'pointer', color:'#2563eb', marginTop:'15px'}}>¿No tienes cuenta? Regístrate</p>
      </form>
    </div>
  );
};

const containerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f8fafc', fontFamily: 'sans-serif' };
const cardStyle = { background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center', width: '350px' };
const inputStyle = { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '8px', border: '1px solid #e2e8f0', boxSizing: 'border-box' };
const btnPrimary = { width: '100%', padding: '12px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

export default Login;