import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

// Página de inicio de sesión
export default function Login({ navigate }) {
  // Saco la función login del contexto
  const { login } = useApp();

  // Estado del formulario con email y contraseña
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  // Estado para la animación de deslizamiento al cambiar de página
  const [sliding, setSliding] = useState(false);

  // Manejo del submit del formulario
  const handleSubmit = async () => {
    // Valido que los campos no estén vacíos
    if (!form.email || !form.password) { setError('Completa todos los campos'); return; }

    // Llamo al login del contexto y espero el resultado
    const result = await login(form.email, form.password);

    // Si va bien navego al home, si no muestro el error
    if (result.ok) navigate('home');
    else setError(result.error);
  };

  // Animación de salida antes de ir al registro
  const goToRegister = () => {
    setSliding(true);
    setTimeout(() => navigate('register'), 300);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* Fondo con imagen del gym */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: 'url(/image.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      {/* Overlay con gradiente para oscurecer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 100%)' }} />

      {/* Header con el logo centrado */}
      <div style={{
        position: 'relative', zIndex: 10, height: 75,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        {/* Al hacer click en el logo vuelvo a la landing */}
        <span onClick={() => navigate('landing')} style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 42, fontWeight: 900,
          letterSpacing: 3, cursor: 'pointer', userSelect: 'none', textTransform: 'uppercase',
        }}>
          <span style={{ color: '#fff' }}>FIT</span>
          <span style={{ color: '#c8f135' }}>TRACK</span>
        </span>
      </div>

      {/* Contenido del formulario con animación de slide */}
      <div style={{
        position: 'relative', zIndex: 2, flex: 1,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px',
        transition: 'transform 0.3s ease, opacity 0.3s ease',
        transform: sliding ? 'translateX(-60px)' : 'translateX(0)',
        opacity: sliding ? 0 : 1,
      }}>
        <div style={{ width: '100%', maxWidth: 440 }}>

          {/* Título y subtítulo */}
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2 style={{ color: '#fff', fontSize: 32, fontWeight: 900, marginBottom: 8 }}>Bienvenido de vuelta</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15 }}>Inicia sesión para continuar tu progreso</p>
          </div>

          {/* Switch entre login y registro */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.08)', borderRadius: 50, padding: 4, marginBottom: 32, border: '1px solid rgba(255,255,255,0.1)' }}>
            {/* Login activo */}
            <button style={{ flex: 1, padding: '11px', borderRadius: 50, background: '#c8f135', color: '#1a1a1a', border: 'none', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
              Iniciar Sesión
            </button>
            {/* Registro inactivo — al hacer click va a register */}
            <button onClick={goToRegister} style={{ flex: 1, padding: '11px', borderRadius: 50, background: 'transparent', color: 'rgba(255,255,255,0.5)', border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
              Registro
            </button>
          </div>

          {/* Card del formulario con blur de fondo */}
          <div style={{ background: 'rgba(15,15,15,0.6)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: '40px 36px' }}>

            {/* Mensaje de error si falla el login */}
            {error && (
              <div style={{ background: 'rgba(255,59,59,0.15)', border: '1px solid rgba(255,59,59,0.4)', borderRadius: 12, padding: '12px 16px', marginBottom: 24, color: '#ff6b6b', fontSize: 14, textAlign: 'center' }}>
                ⚠️ {error}
              </div>
            )}

            {/* Genero los inputs dinámicamente desde un array */}
            {[
              { key: 'email', label: 'Email', type: 'email', placeholder: 'tu@email.com' },
              { key: 'password', label: 'Contraseña', type: 'password', placeholder: '••••••••' },
            ].map(field => (
              <div key={field.key} style={{ marginBottom: 24 }}>
                <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 10, letterSpacing: 1, textTransform: 'uppercase' }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => { setForm(p => ({ ...p, [field.key]: e.target.value })); setError(''); }}
                  // Al pulsar Enter también hace submit
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                  style={{ width: '100%', padding: '14px 16px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }}
                  // Cambio el borde al hacer focus para dar feedback visual
                  onFocus={e => { e.target.style.borderColor = '#c8f135'; e.target.style.background = 'rgba(200,241,53,0.05)'; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.background = 'rgba(255,255,255,0.06)'; }}
                />
              </div>
            ))}

            {/* Botón de submit */}
            <button onClick={handleSubmit} style={{ width: '100%', padding: '15px', background: 'linear-gradient(135deg, #c8f135, #a8d010)', color: '#1a1a1a', border: 'none', borderRadius: 12, fontWeight: 800, fontSize: 16, cursor: 'pointer', marginTop: 8, marginBottom: 20, boxShadow: '0 4px 20px rgba(200,241,53,0.3)' }}>
              Iniciar Sesión →
            </button>

            {/* Link para ir al registro */}
            <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: 14, margin: 0 }}>
              ¿No tienes cuenta?{' '}
              <span style={{ color: '#c8f135', cursor: 'pointer', fontWeight: 600 }} onClick={goToRegister}>Regístrate ahora</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}