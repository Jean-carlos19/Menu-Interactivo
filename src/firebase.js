import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // Faltaba esta línea
import { getFirestore } from "firebase/firestore"; // Faltaba esta línea

const firebaseConfig = {
  apiKey: "AIzaSyDPZVsswU12t4q986uHh9_e7u9zoRzwJu4",
  authDomain: "muro-interactivo-2681a.firebaseapp.com",
  projectId: "muro-interactivo-2681a",
  storageBucket: "muro-interactivo-2681a.firebasestorage.app",
  messagingSenderId: "703359421067",
  appId: "1:703359421067:web:05747420a80c4353a8228e"
};

// Inicializamos Firebase una sola vez
const app = initializeApp(firebaseConfig);

// Exportamos los servicios para usarlos en Login y Registro
export const auth = getAuth(app);
export const db = getFirestore(app);