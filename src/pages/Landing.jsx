import React from 'react';

// Página de inicio que ve el usuario antes de loguearse
export default function Landing({ navigate }) {
  return (
    <div style={{
      minHeight: '100vh', position: 'relative',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Imagen de fondo a pantalla completa */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: 'url(/imageLanding.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      {/* Overlay oscuro encima de la imagen para que se lea bien el texto */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'rgba(0,0,0,0.45)',
      }} />

      {/* Contenido centrado por encima del fondo */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center', padding: '40px 24px',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center',
      }}>
        {/* Título principal con tamaño responsive usando clamp */}
        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(70px, 14vw, 150px)',
          letterSpacing: 6,
          lineHeight: 1,
          marginBottom: 16,
          color: '#fff',
          textShadow: '2px 4px 20px rgba(0,0,0,0.5)',
        }}>
          Fit<span style={{ color: '#c8f135' }}>Track</span>
        </h1>

        {/* Subtítulo con descripción de la app */}
        <p style={{
          fontSize: 'clamp(16px, 2vw, 20px)',
          color: 'rgba(255,255,255,0.9)',
          maxWidth: 560,
          margin: '0 auto 40px',
          fontWeight: 600,
          lineHeight: 1.6,
          textShadow: '1px 2px 8px rgba(0,0,0,0.6)',
        }}>
          Transforma tu cuerpo y tu energía, entrenando con constancia y siguiendo tu progreso con FitTrack
        </p>

        {/* Botones de acción — uno para login y otro para registro */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          {/* Botón principal verde para ir al login */}
          <button
            onClick={() => navigate('login')}
            style={{
              padding: '14px 48px', fontSize: 16, fontWeight: 700,
              background: '#c8f135', color: '#1a1a1a',
              border: 'none', borderRadius: 50, cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(200,241,53,0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            // Efecto hover: sube un poco y aumenta la sombra
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(200,241,53,0.5)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(200,241,53,0.4)';
            }}
          >
            Comenzar
          </button>
          {/* Botón secundario transparente para ir al registro */}
          <button
            onClick={() => navigate('register')}
            style={{
              padding: '14px 48px', fontSize: 16, fontWeight: 700,
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              color: '#fff',
              border: '2px solid rgba(255,255,255,0.6)',
              borderRadius: 50, cursor: 'pointer',
              transition: 'border-color 0.2s, background 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#c8f135';
              e.currentTarget.style.background = 'rgba(200,241,53,0.15)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
            }}
          >
            Crear cuenta
          </button>
        </div>
      </div>
    </div>
  );
}