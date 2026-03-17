import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Salad, Dumbbell, ClipboardList, Pill, LogIn, UserPlus, LogOut, X } from 'lucide-react';

// Menú cuando el usuario está logueado
const menuLoggedIn = [
  { label: 'Inicio', page: 'home', icon: Home },
  { label: 'Mi Dieta', page: 'dieta', icon: Salad },
  { label: 'Mis Ejercicios', page: 'ejercicios', icon: Dumbbell },
  { label: 'Rutinas Predeterminadas', page: 'rutinas', icon: ClipboardList },
  { label: 'Suplementación', page: 'suplementos', icon: Pill },
];

// Menú cuando NO hay sesión iniciada
const menuLoggedOut = [
  { label: 'Inicio', page: 'landing', icon: Home },
  { label: 'Iniciar Sesión', page: 'login', icon: LogIn },
  { label: 'Registrarse', page: 'register', icon: UserPlus },
];

export default function Sidebar({ navigate, currentPage }) {
  // Saco del contexto el estado del sidebar y los datos del usuario
  const { sidebarOpen, setSidebarOpen, currentUser, logout } = useApp();

  // Elijo el menú según si hay usuario o no
  const menu = currentUser ? menuLoggedIn : menuLoggedOut;

  return (
    <>
      {/* Overlay oscuro detrás del sidebar, al hacer click lo cierra */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 150,
            backdropFilter: 'blur(4px)',
          }}
        />
      )}

      {/* Panel lateral — se desliza desde la izquierda con transform */}
      <div style={{
        position: 'fixed', top: 0, left: 0, bottom: 0,
        width: 300, zIndex: 200,
        background: 'rgba(10,10,10,0.97)',
        backdropFilter: 'blur(24px)',
        borderRight: '1px solid rgba(255,255,255,0.07)',
        // Si está abierto lo muestro, si no lo desplazo fuera de pantalla
        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column',
      }}>

        {/* Cabecera del sidebar con logo y botón de cerrar */}
        <div style={{
          padding: '24px 24px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 36, fontWeight: 900,
            letterSpacing: 3, textTransform: 'uppercase',
            userSelect: 'none',
          }}>
            <span style={{ color: '#fff' }}>FIT</span>
            <span style={{ color: '#c8f135' }}>TRACK</span>
          </span>
          {/* Botón X para cerrar el sidebar */}
          <button
            onClick={() => setSidebarOpen(false)}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10,
              width: 36, height: 36,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'rgba(255,255,255,0.6)',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Info del usuario — solo visible si está logueado */}
        {currentUser && (
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            {/* Avatar con la inicial del usuario */}
            <div style={{
              width: 46, height: 46, borderRadius: '50%',
              background: 'linear-gradient(135deg, #c8f135, #86b800)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: 19, color: '#1a1a1a',
              flexShrink: 0, boxShadow: '0 0 20px rgba(200,241,53,0.3)',
            }}>
              {(currentUser.username || currentUser.email)?.[0]?.toUpperCase()}
            </div>
            {/* Nombre y email del usuario */}
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {currentUser.username || 'Usuario'}
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {currentUser.email}
              </div>
            </div>
          </div>
        )}

        {/* Lista de items de navegación */}
        <nav style={{ flex: 1, padding: '12px', overflowY: 'auto' }}>
          {menu.map(item => {
            // Compruebo si este item es la página activa
            const isActive = currentPage === item.page;
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                onClick={() => { navigate(item.page); setSidebarOpen(false); }}
                style={{
                  width: '100%', textAlign: 'left',
                  padding: '13px 16px',
                  marginBottom: 4,
                  // Fondo verde suave si está activo, transparente si no
                  background: isActive ? 'rgba(200,241,53,0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(200,241,53,0.25)' : '1px solid transparent',
                  borderRadius: 12,
                  color: isActive ? '#c8f135' : 'rgba(255,255,255,0.7)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: 15,
                  display: 'flex', alignItems: 'center', gap: 14,
                  transition: 'all 0.15s',
                  cursor: 'pointer',
                }}
                // Hover solo si no está activo para no sobreescribir el estilo activo
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.color = '#fff';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                  }
                }}
              >
                {/* Icono con más grosor si está activo */}
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} style={{ flexShrink: 0 }} />
                <span>{item.label}</span>
                {/* Punto verde indicador de página activa */}
                {isActive && <span style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#c8f135', display: 'block' }} />}
              </button>
            );
          })}
        </nav>

        {/* Botón de cerrar sesión abajo del todo, solo si está logueado */}
        {currentUser && (
          <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <button
              onClick={() => { logout(); navigate('landing'); setSidebarOpen(false); }}
              style={{
                width: '100%', padding: '13px',
                background: 'rgba(255,59,59,0.1)',
                border: '1px solid rgba(255,59,59,0.2)',
                borderRadius: 12,
                color: '#ff6b6b',
                fontWeight: 700, fontSize: 15, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,59,59,0.2)';
                e.currentTarget.style.borderColor = 'rgba(255,59,59,0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,59,59,0.1)';
                e.currentTarget.style.borderColor = 'rgba(255,59,59,0.2)';
              }}
            >
              <LogOut size={18} />
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </>
  );
}