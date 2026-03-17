import React from 'react';
import { useApp } from '../context/AppContext';
import { Salad, Dumbbell, ClipboardList, Pill, UtensilsCrossed, Flame, Beef } from 'lucide-react';

// Tarjetas de navegación a las secciones principales
const cards = [
  { page: 'dieta', label: 'Mi Dieta', icon: Salad, desc: 'Gestiona tu alimentación diaria', color: '#4ade80' },
  { page: 'ejercicios', label: 'Mis Ejercicios', icon: Dumbbell, desc: 'Registra tus entrenamientos', color: '#60a5fa' },
  { page: 'rutinas', label: 'Rutinas Predeterminadas', icon: ClipboardList, desc: 'Planes de entrenamiento listos', color: '#f472b6' },
  { page: 'suplementos', label: 'Suplementación', icon: Pill, desc: 'Controla tus suplementos', color: '#fb923c' },
];

// Función que genera el array de estadísticas con los valores actuales
const stats = (dieta, ejercicios, suplementos, totalCals, totalProt) => [
  { label: 'Comidas registradas', value: dieta.length, icon: UtensilsCrossed, color: '#fff' },
  { label: 'Calorías totales', value: `${totalCals} kcal`, icon: Flame, color: '#fb923c' },
  { label: 'Proteínas totales', value: `${totalProt}g`, icon: Beef, color: '#4ade80' },
  { label: 'Ejercicios guardados', value: ejercicios.length, icon: Dumbbell, color: '#60a5fa' },
  { label: 'Suplementos', value: suplementos.length, icon: Pill, color: '#f472b6' },
];

// Página principal después del login
export default function Home({ navigate }) {
  // Saco del contexto los datos del usuario y las listas
  const { currentUser, dieta, ejercicios, suplementos } = useApp();

  // Calculo los totales de calorías y proteínas sumando toda la dieta
  const totalCals = dieta.reduce((acc, d) => acc + Number(d.calorias || 0), 0);
  const totalProt = dieta.reduce((acc, d) => acc + Number(d.proteinas || 0), 0);

  // Genero el array de stats con los valores calculados
  const statList = stats(dieta, ejercicios, suplementos, totalCals, totalProt);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Fondo fijo para que no haga scroll con el contenido */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, backgroundImage: 'url(/gym.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, background: 'rgba(0,0,0,0.6)' }} />

      <div style={{ position: 'relative', zIndex: 2, padding: '32px 24px', maxWidth: 1200, margin: '0 auto' }}>

        {/* Tarjeta de bienvenida con avatar e info del usuario */}
        <div style={{
          background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)',
          border: '2px solid rgba(255,255,255,0.2)', borderRadius: 20,
          padding: '28px 32px', marginBottom: 32,
          display: 'flex', alignItems: 'center', gap: 20,
        }}>
          {/* Avatar con la inicial del usuario */}
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'linear-gradient(135deg, #c8f135, #86b800)',
            border: '3px solid rgba(255,255,255,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: 28, color: '#1a1a1a', flexShrink: 0,
          }}>
            {(currentUser?.username || currentUser?.email)?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, color: '#fff' }}>
              ¡Bienvenido, {currentUser?.username || currentUser?.email}!
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15 }}>
              Aquí tienes un resumen de tu progreso hoy
            </p>
          </div>
        </div>

        {/* Grid de estadísticas con iconos de lucide */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 32 }}>
          {statList.map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} style={{
                background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)',
                border: '2px solid rgba(255,255,255,0.15)', borderRadius: 16,
                padding: '20px 16px', textAlign: 'center',
              }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                  <Icon size={28} color={stat.color} strokeWidth={1.8} />
                </div>
                <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 4, color: '#fff' }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.3 }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Sección de tarjetas de navegación */}
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, color: '#fff' }}>Secciones</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {cards.map(card => {
            const Icon = card.icon;
            return (
              // Cada tarjeta es un botón que navega a su sección
              <button
                key={card.page}
                onClick={() => navigate(card.page)}
                style={{
                  background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)',
                  border: '2px solid rgba(255,255,255,0.15)', borderRadius: 20,
                  padding: '28px 24px', cursor: 'pointer', textAlign: 'left',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  display: 'flex', flexDirection: 'column', gap: 8,
                }}
                // Efecto de elevación al pasar el ratón
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = `0 8px 30px ${card.color}55`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Icono de la sección con fondo de color */}
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: card.color + '22',
                  border: `2px solid ${card.color}44`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 4,
                }}>
                  <Icon size={26} color={card.color} strokeWidth={1.8} />
                </div>
                <div style={{ fontWeight: 800, fontSize: 17, color: '#fff' }}>{card.label}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{card.desc}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: card.color, marginTop: 4 }}>Ver más →</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}