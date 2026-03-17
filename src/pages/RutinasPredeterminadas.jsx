// RutinasPredeterminadas.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ClipboardList } from 'lucide-react';

// Colores según el nivel de dificultad
const nivelColor = { 'Principiante': '#4ade80', 'Intermedio': '#fb923c', 'Avanzado': '#f87171' };

export default function RutinasPredeterminadas({ navigate }) {
  const { rutinas } = useApp();
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('Todos');

  // Filtro las rutinas por nivel
  const filtered = filter === 'Todos' ? rutinas : rutinas.filter(r => r.nivel === filter);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, backgroundImage: 'url(/gym.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, background: 'rgba(0,0,0,0.6)' }} />

      <div style={{ position: 'relative', zIndex: 2, padding: '32px 24px', maxWidth: 1000, margin: '0 auto' }}>

        {/* Título de la sección */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>Rutinas Predeterminadas</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>Planes de entrenamiento probados y listos para usar</p>
        </div>

        {/* Botones de filtro por nivel */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
          {['Todos', 'Principiante', 'Intermedio', 'Avanzado'].map(n => (
            <button key={n} onClick={() => setFilter(n)} style={{
              padding: '8px 20px', borderRadius: 50, fontSize: 13, fontWeight: 700,
              background: filter === n ? (nivelColor[n] || '#c8f135') : 'rgba(255,255,255,0.1)',
              color: filter === n ? '#1a1a1a' : '#fff',
              border: `2px solid ${filter === n ? (nivelColor[n] || '#c8f135') : 'rgba(255,255,255,0.2)'}`,
              cursor: 'pointer',
            }}>{n}</button>
          ))}
        </div>

        {/* Mensaje si no hay rutinas */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'rgba(255,255,255,0.6)' }}>
            <ClipboardList size={48} color='rgba(255,255,255,0.2)' strokeWidth={1} style={{ marginBottom: 12 }} />
            <p style={{ fontSize: 18, fontWeight: 600, color: '#fff' }}>No hay rutinas disponibles</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {filtered.map(rutina => (
              // Al hacer click expando/colapso los ejercicios de la rutina
              <div key={rutina.id}
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: `2px solid ${selected?.id === rutina.id ? nivelColor[rutina.nivel] : 'rgba(255,255,255,0.15)'}`, borderRadius: 20, padding: '24px', cursor: 'pointer', transition: 'transform 0.2s' }}
                onClick={() => setSelected(selected?.id === rutina.id ? null : rutina)}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <h3 style={{ fontWeight: 800, fontSize: 18, lineHeight: 1.3, color: '#fff' }}>{rutina.nombre}</h3>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', background: nivelColor[rutina.nivel] + '33', color: nivelColor[rutina.nivel], borderRadius: 20, border: `1px solid ${nivelColor[rutina.nivel]}55`, flexShrink: 0, marginLeft: 8 }}>{rutina.nivel}</span>
                </div>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5, marginBottom: 16 }}>{rutina.descripcion}</p>
                <div style={{ display: 'flex', gap: 24 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: 800, fontSize: 18, color: '#fff' }}>{rutina.dias}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>días/sem</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: 800, fontSize: 18, color: '#fff' }}>{rutina.ejercicios.length}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>ejercicios</div>
                  </div>
                </div>
                {/* Lista de ejercicios de la rutina, solo visible si está seleccionada */}
                {selected?.id === rutina.id && (
                  <div style={{ borderTop: '2px solid rgba(255,255,255,0.1)', paddingTop: 16, marginTop: 16 }}>
                    <p style={{ fontSize: 12, fontWeight: 700, marginBottom: 10, color: 'rgba(255,255,255,0.4)', letterSpacing: 1, textTransform: 'uppercase' }}>Ejercicios incluidos</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {rutina.ejercicios.map((ej, i) => (
                        <span key={i} style={{ fontSize: 12, padding: '5px 12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20, fontWeight: 500, color: '#fff' }}>{ej}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}