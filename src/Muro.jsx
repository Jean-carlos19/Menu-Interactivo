
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from './firebase'; 
import { collection, addDoc, query, orderBy, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import './Muro.css';

const Muro = () => {
  const [user, setUser] = useState(null);
  const [nuevoPost, setNuevoPost] = useState('');
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (usuarioActual) => {
      setUser(usuarioActual);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("fecha", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setPosts(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });
    return () => unsub();
  }, []);

  const publicarPost = async (e) => {
    e.preventDefault();
    if (!nuevoPost.trim()) return;

    try {
      await addDoc(collection(db, "posts"), {
        texto: nuevoPost,
        autor: user.email,
        fecha: new Date()
      });
      setNuevoPost(''); 
    } catch (error) {
      alert("Error al publicar: " + error.message);
    }
  };

  return (
    <div className="muro-page">
      <nav className="muro-navbar">
        <div className="muro-logo" onClick={() => navigate('/')}>
          Muro<span>Interactivo</span>
        </div>
        <button className="btn-nav-home" onClick={() => navigate('/')}>
          Ir al Inicio
        </button>
      </nav>

      <div className="muro-content">
        {user ? (
          <div className="publish-card">
            <h3>Comparte un mensaje</h3>
            <form onSubmit={publicarPost}>
              <textarea 
                placeholder="Escribe algo interesante..."
                value={nuevoPost}
                onChange={(e) => setNuevoPost(e.target.value)}
                required
              />
              <button type="submit" className="btn-publish">Publicar Anuncio</button>
            </form>
          </div>
        ) : (
          <div className="login-prompt">
            <p>¿Quieres publicar algo? <span onClick={() => navigate('/login')}>Inicia sesión aquí</span></p>
          </div>
        )}

        <div className="feed-container">
          {posts.map(post => (
            <div className="comment-card" key={post.id}>
              <div className="comment-header">
                <div className="user-avatar">
                  {post.autor[0].toUpperCase()}
                </div>
                <div className="user-info">
                  <span className="user-name">{post.autor.split('@')[0]}</span>
                  <span className="post-date">Hace un momento</span>
                </div>
              </div>
              <p className="comment-text">{post.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Muro;