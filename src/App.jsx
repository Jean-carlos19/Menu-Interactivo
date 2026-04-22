/*import Inicio from './Inicio'; // Asegúrate de que no tenga la extensión .js aquí

function App() {
  return (
    <Inicio />
  );
}

export default App;*/


/*import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inicio from './Inicio';
import Muro from './Muro';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/muro" element={<Muro />} />
      </Routes>
    </Router>
  );
}

export default App;*/


/*
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inicio from './Inicio';
import Muro from './Muro';
// Nota: Estos archivos los crearemos en el paso 3
import Login from './Login';
import Registro from './Registro';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/muro" element={<Muro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
      </Routes>
    </Router>
  );
}

export default App;*/


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inicio from './Inicio';
import Muro from './Muro';
import Login from './Login';      // <--- Verifica que el archivo se llame Login.jsx
import Registro from './Registro'; // <--- Verifica que el archivo se llame Registro.jsx

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/muro" element={<Muro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
      </Routes>
    </Router>
  );
}

export default App;