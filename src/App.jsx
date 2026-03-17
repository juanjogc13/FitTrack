import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/NavBar';
import Sidebar from './components/SideBar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import MiDieta from './pages/MiDieta';
import MisEjercicios from './pages/MisEjercicios';
import RutinasPredeterminadas from './pages/RutinasPredeterminadas';
import Suplementacion from './pages/Suplementacion';

// Componente que gestiona la navegación entre páginas
// Lo hago separado del App para poder usar el hook useApp
function Router() {
  const { currentUser } = useApp();

  // Estado que guarda la página actual — empezamos en landing
  const [page, setPage] = useState('landing');

  // Función de navegación que simplemente cambia el estado
  const navigate = (p) => setPage(p);

  // Páginas públicas — no necesitan login
  if (page === 'landing') return <Landing navigate={navigate} />;
  if (page === 'login') return <Login navigate={navigate} />;
  if (page === 'register') return <Register navigate={navigate} />;

  // Si no hay usuario logueado y intenta acceder a una página privada
  // lo mando al login directamente
  if (!currentUser) return <Login navigate={navigate} />;

  // Páginas privadas — solo accesibles con sesión iniciada
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navbar fijo arriba en todas las páginas privadas */}
      <Navbar navigate={navigate} currentPage={page} />
      {/* Sidebar lateral que se abre con el hamburguesa */}
      <Sidebar navigate={navigate} currentPage={page} />
      {/* Contenido principal con padding para que no tape el navbar */}
      <main style={{ flex: 1, paddingTop: '70px' }}>
        {page === 'home' && <Home navigate={navigate} />}
        {page === 'dieta' && <MiDieta navigate={navigate} />}
        {page === 'ejercicios' && <MisEjercicios navigate={navigate} />}
        {page === 'rutinas' && <RutinasPredeterminadas navigate={navigate} />}
        {page === 'suplementos' && <Suplementacion navigate={navigate} />}
      </main>
    </div>
  );
}

// Componente raíz que envuelve todo con el contexto global
export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}