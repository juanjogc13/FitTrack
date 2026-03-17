import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

// Barra de navegación fija en la parte superior de la app
export default function Navbar({ navigate }) {
  // Saco del contexto lo que necesito: usuario, sidebar y logout
  const { currentUser, setSidebarOpen, sidebarOpen, logout } = useApp();

  // Estado para mostrar/ocultar el dropdown del avatar
  const [showMenu, setShowMenu] = useState(false);

  return (
    // Nav fijo arriba con blur de fondo para que se vea chulo
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: '70px',
      background: 'rgba(10,10,10,0.9)',
      backdropFilter: 'blur(24px)',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      // Grid de 3 columnas: izquierda, centro y derecha
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center',
      padding: '0 28px',
    }}>

      {/* Izquierda — botón hamburguesa para abrir el sidebar */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: 5, padding: 4,
          }}
        >
          {/* Las 3 líneas del menú hamburguesa */}
          <span style={{ display: 'block', width: 26, height: 2.5, background: '#fff', borderRadius: 2, transition: 'transform 0.2s' }} />
          <span style={{ display: 'block', width: 26, height: 2.5, background: '#fff', borderRadius: 2 }} />
          <span style={{ display: 'block', width: 26, height: 2.5, background: '#fff', borderRadius: 2, transition: 'transform 0.2s' }} />
        </button>
      </div>

      {/* Centro — logo que al hacer click vuelve al home */}
      <span
        onClick={() => navigate('home')}
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 42,
          fontWeight: 900,
          letterSpacing: 3,
          cursor: 'pointer',
          textTransform: 'uppercase',
          userSelect: 'none',
          lineHeight: 1,
        }}
      >
        <span style={{ color: '#fff' }}>FIT</span>
        <span style={{ color: '#c8f135' }}>TRACK</span>
      </span>

      {/* Derecha — info del usuario y dropdown con logout */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12, position: 'relative' }}>
        {/* Solo muestro esto si hay un usuario logueado */}
        {currentUser && (
          <>
            {/* Email o username del usuario a la izquierda del avatar */}
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontWeight: 500, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {currentUser.email || currentUser.username}
            </span>

            {/* Avatar circular con la inicial del usuario */}
            <div
              onClick={() => setShowMenu(!showMenu)}
              style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'linear-gradient(135deg, #c8f135, #86b800)',
                border: '2px solid rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 900, fontSize: 17, color: '#1a1a1a',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(200,241,53,0.25)',
                userSelect: 'none',
                flexShrink: 0,
              }}
            >
              {(currentUser.username || currentUser.email)?.[0]?.toUpperCase()}
            </div>

            {/* Dropdown que aparece al hacer click en el avatar */}
            {showMenu && (
              <div style={{
                position: 'absolute', top: 52, right: 0,
                background: 'rgba(15,15,15,0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 14,
                padding: '8px',
                minWidth: 180,
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              }}>
                {/* Cabecera del dropdown con nombre y email */}
                <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: 6 }}>
                  <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{currentUser.username || 'Usuario'}</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 2 }}>{currentUser.email}</div>
                </div>
                {/* Botón de cerrar sesión dentro del dropdown */}
                <button
                  onClick={() => { logout(); navigate('landing'); setShowMenu(false); }}
                  style={{
                    width: '100%', padding: '10px 14px',
                    background: 'rgba(255,59,59,0.1)',
                    border: '1px solid rgba(255,59,59,0.2)',
                    borderRadius: 10,
                    color: '#ff6b6b', fontWeight: 600, fontSize: 14,
                    cursor: 'pointer', textAlign: 'left',
                  }}
                >
                  Cerrar sesión →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </nav>
  );
}