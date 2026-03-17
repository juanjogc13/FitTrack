import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

// Página de registro de nuevo usuario
export default function Register({ navigate }) {
  // Saco la función register del contexto
  const { register } = useApp();

  // Estado del formulario con los tres campos necesarios
  const [form, setForm] = useState({ email: '', username: '', password: '' });
  const [error, setError] = useState('');
  const [sliding, setSliding] = useState(false);

  const handleSubmit = async () => {
    // Valido que todos los campos estén rellenos
    if (!form.email || !form.username || !form.password) { setError('Completa todos los campos'); return; }
    // La contraseña tiene que tener al menos 4 caracteres
    if (form.password.length < 4) { setError('La contraseña debe tener al menos 4 caracteres'); return; }

    // Llamo al register del contexto y espero el resultado
    const result = await register(form.email, form.username, form.password);

    if (result.ok) navigate('home');
    else setError(result.error);
  };

  // Animación de salida antes de ir al login
  const goToLogin = () => {
    setSliding(true);
    setTimeout(() => navigate('login'), 300);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* Fondo con imagen */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: 'url(/image.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 100%)' }} />

      {/* Header con logo */}
      <div style={{
        position: 'relative', zIndex: 10, height: 75,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span onClick={() => navigate('landing')} style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 42, fontWeight: 900,
          letterSpacing: 3, cursor: 'pointer', userSelect: 'none', textTransform: 'uppercase',
        }}>
          <span style={{ color: '#fff' }}>FIT</span>
          <span style={{ color: '#c8f135' }}>TRACK</span>
        </span>
      </div>

      {/* Formulario con animación de slide hacia la derecha */}
      <div style={{
        position: 'relative', zIndex: 2, flex: 1,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px',
        transition: 'transform 0.3s ease, opacity 0.3s ease',
        // El registro sale hacia la derecha (opuesto al login)
        transform: sliding ? 'translateX(60px)' : 'translateX(0)',
        opacity: sliding ? 0 : 1,
      }}>
        <div style={{ width: '100%', maxWidth: 440 }}>

          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2 style={{ color: '#fff', fontSize: 32, fontWeight: 900, marginBottom: 8 }}>Crea tu cuenta</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15 }}>Empieza tu transformación hoy</p>
          </div>

          {/* Switch entre login y registro — aquí registro está activo */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.08)', borderRadius: 50, padding: 4, marginBottom: 32, border: '1px solid rgba(255,255,255,0.1)' }}>
            <button onClick={goToLogin} style={{ flex: 1, padding: '11px', borderRadius: 50, background: 'transparent', color: 'rgba(255,255,255,0.5)', border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
              Iniciar Sesión
            </button>
            {/* Registro activo */}
            <button style={{ flex: 1, padding: '11px', borderRadius: 50, background: '#c8f135', color: '#1a1a1a', border: 'none', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
              Registro
            </button>
          </div>

          <div style={{ background: 'rgba(15,15,15,0.6)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: '40px 36px' }}>

            {/* Error de validación o de la API */}
            {error && (
              <div style={{ background: 'rgba(255,59,59,0.15)', border: '1px solid rgba(255,59,59,0.4)', borderRadius: 12, padding: '12px 16px', marginBottom: 24, color: '#ff6b6b', fontSize: 14, textAlign: 'center' }}>
                ⚠️ {error}
              </div>
            )}

            {/* Tres campos: email, usuario y contraseña */}
            {[
              { key: 'email', label: 'Correo Electrónico', type: 'email', placeholder: 'tu@email.com' },
              { key: 'username', label: 'Usuario', type: 'text', placeholder: 'Tu nombre de usuario' },
              { key: 'password', label: 'Contraseña', type: 'password', placeholder: 'Mínimo 4 caracteres' },
            ].map(field => (
              <div key={field.key} style={{ marginBottom: 20 }}>
                <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 10, letterSpacing: 1, textTransform: 'uppercase' }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => { setForm(p => ({ ...p, [field.key]: e.target.value })); setError(''); }}
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                  style={{ width: '100%', padding: '14px 16px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, color: '#fff', fontSize: 15, outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => { e.target.style.borderColor = '#c8f135'; e.target.style.background = 'rgba(200,241,53,0.05)'; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.background = 'rgba(255,255,255,0.06)'; }}
                />
              </div>
            ))}

            {/* Botón de crear cuenta */}
            <button onClick={handleSubmit} style={{ width: '100%', padding: '15px', background: 'linear-gradient(135deg, #c8f135, #a8d010)', color: '#1a1a1a', border: 'none', borderRadius: 12, fontWeight: 800, fontSize: 16, cursor: 'pointer', marginTop: 12, boxShadow: '0 4px 20px rgba(200,241,53,0.3)' }}>
              Crear cuenta →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}