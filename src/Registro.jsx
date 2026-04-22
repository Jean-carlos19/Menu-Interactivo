import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from './firebase'; // Tu conexión corregida
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const Registro = () => {
  // Aquí guardamos lo que el usuario escribe en tiempo real
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();

  const manejarRegistro = async (e) => {
    e.preventDefault(); // Evita que la página se recargue sola

    try {
      // 1. Creamos el usuario en la sección de Autenticación de Firebase
      const infoUsuario = await createUserWithEmailAndPassword(auth, email, password);
      
      // 2. Guardamos los datos extra (nombre/apellido) en la base de datos Firestore
      await setDoc(doc(db, "usuarios", infoUsuario.user.uid), {
        nombre: nombre,
        apellido: apellido,
        email: email,
        usuario: email.split('@')[0], // Un nombre de usuario automático basado en el correo
        fechaRegistro: new Date()
      });

      alert("¡Cuenta creada con éxito! Ahora puedes iniciar sesión.");
      navigate('/login'); // Te manda al login automáticamente

    } catch (error) {
      console.error(error);
      alert("Error al crear cuenta: " + error.message);
    }
  };

  return (
    <div style={containerStyle}>
      <form style={cardStyle} onSubmit={manejarRegistro}>
        <h2 style={{ color: '#0f172a' }}>Crea tu Cuenta</h2>
        <p style={{ color: '#64748b', marginBottom: '20px' }}>Forma parte de nuestra comunidad tecnológica.</p>
        
        <input 
          type="text" placeholder="Nombre" style={inputStyle} 
          onChange={(e) => setNombre(e.target.value)} required 
        />
        <input 
          type="text" placeholder="Apellido" style={inputStyle} 
          onChange={(e) => setApellido(e.target.value)} required 
        />
        <input 
          type="email" placeholder="Correo electrónico" style={inputStyle} 
          onChange={(e) => setEmail(e.target.value)} required 
        />
        <input 
          type="password" placeholder="Contraseña (mínimo 6 caracteres)" style={inputStyle} 
          onChange={(e) => setPassword(e.target.value)} required 
        />
        
        <button type="submit" style={btnSecondary}>Registrarme</button>
        
        <p style={{ marginTop: '20px', fontSize: '0.9rem' }}>
          ¿Ya tienes cuenta? 
          <span 
            onClick={() => navigate('/login')} 
            style={{ color: '#2563eb', cursor: 'pointer', fontWeight: 'bold', marginLeft: '5px' }}
          >
            Inicia sesión
          </span>
        </p>
      </form>
    </div>
  );
};

// Estilos (manteniendo tu diseño elegante)
const containerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f8fafc', fontFamily: 'sans-serif' };
const cardStyle = { background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center', width: '100%', maxWidth: '350px' };
const inputStyle = { width: '100%', padding: '12px', margin: '8px 0', borderRadius: '8px', border: '1px solid #e2e8f0', boxSizing: 'border-box' };
const btnSecondary = { width: '100%', padding: '12px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' };

export default Registro;