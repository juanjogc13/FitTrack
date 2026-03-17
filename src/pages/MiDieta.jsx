// MiDieta.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Flame, Beef, Wheat, Droplets, Plus, X, Pencil, Trash2 } from 'lucide-react';

// Formulario vacío por defecto
const emptyForm = { nombre: '', calorias: '', proteinas: '', carbos: '', grasas: '', hora: '' };

export default function MiDieta({ navigate }) {
  const { dieta, addComida, updateComida, deleteComida } = useApp();

  // Estados del componente
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [detail, setDetail] = useState(null);

  // Calculo los totales sumando todos los items de la dieta
  const totalCals = dieta.reduce((a, d) => a + Number(d.calorias || 0), 0);
  const totalProt = dieta.reduce((a, d) => a + Number(d.proteinas || 0), 0);
  const totalCarbs = dieta.reduce((a, d) => a + Number(d.carbos || 0), 0);
  const totalFat = dieta.reduce((a, d) => a + Number(d.grasas || 0), 0);

  // Guarda o actualiza una comida según si estamos editando o creando
  const handleSave = async () => {
    if (!form.nombre) return;
    if (editId) { await updateComida(editId, form); setEditId(null); }
    else await addComida(form);
    setForm(emptyForm);
    setShowForm(false);
  };

  // Rellena el formulario con los datos del item a editar
  const handleEdit = (item) => {
    setForm({ ...item });
    setEditId(item.id);
    setShowForm(true);
    setDetail(null);
  };

  // Estilo reutilizable para los inputs
  const inputStyle = {
    width: '100%', padding: '10px 12px',
    background: 'rgba(255,255,255,0.1)',
    border: '2px solid rgba(255,255,255,0.2)',
    borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box'
  };

  // Datos de las estadísticas con su icono y color
  const statsData = [
    { label: 'Calorías', value: `${totalCals} kcal`, color: '#fb923c', icon: Flame },
    { label: 'Proteínas', value: `${totalProt}g`, color: '#4ade80', icon: Beef },
    { label: 'Carbohidratos', value: `${totalCarbs}g`, color: '#60a5fa', icon: Wheat },
    { label: 'Grasas', value: `${totalFat}g`, color: '#f472b6', icon: Droplets },
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Fondo con imagen del gym */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, backgroundImage: 'url(/gym.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      {/* Overlay oscuro encima de la imagen */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, background: 'rgba(0,0,0,0.6)' }} />

      {/* Contenido principal por encima del fondo */}
      <div style={{ position: 'relative', zIndex: 2, padding: '32px 24px', maxWidth: 900, margin: '0 auto' }}>

        {/* Cabecera de la sección con título y botón de añadir */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>Mi Dieta</h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>Gestiona tu alimentación diaria</p>
          </div>
          <button
            onClick={() => { setShowForm(!showForm); setForm(emptyForm); setEditId(null); }}
            style={{ padding: '12px 24px', background: '#c8f135', color: '#1a1a1a', border: 'none', borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            {showForm ? <><X size={16} /> Cancelar</> : <><Plus size={16} /> Añadir comida</>}
          </button>
        </div>

        {/* Tarjetas con los totales nutricionales */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
          {statsData.map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: `2px solid ${s.color}44`, borderRadius: 14, padding: '14px 12px', textAlign: 'center' }}>
                <Icon size={20} color={s.color} strokeWidth={1.8} style={{ marginBottom: 6 }} />
                <div style={{ fontWeight: 800, fontSize: 18, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
              </div>
            );
          })}
        </div>

        {/* Formulario para añadir o editar comida */}
        {showForm && (
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '2px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: 28, marginBottom: 28 }}>
            <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 20, color: '#fff' }}>
              {editId ? 'Editar comida' : 'Nueva comida'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))', gap: 16 }}>
              {[
                { key: 'nombre', label: 'Nombre', type: 'text' },
                { key: 'hora', label: 'Hora', type: 'time' },
                { key: 'calorias', label: 'Calorías (kcal)', type: 'number' },
                { key: 'proteinas', label: 'Proteínas (g)', type: 'number' },
                { key: 'carbos', label: 'Carbohidratos (g)', type: 'number' },
                { key: 'grasas', label: 'Grasas (g)', type: 'number' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4, display: 'block' }}>{f.label}</label>
                  <input
                    type={f.type}
                    value={form[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#c8f135'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
                  />
                </div>
              ))}
            </div>
            <button onClick={handleSave} style={{ marginTop: 20, padding: '12px 32px', background: '#c8f135', color: '#1a1a1a', border: 'none', borderRadius: 50, fontWeight: 700, cursor: 'pointer' }}>
              {editId ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        )}

        {/* Lista de comidas o mensaje vacío */}
        {dieta.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'rgba(255,255,255,0.6)' }}>
            <Flame size={48} color='rgba(255,255,255,0.2)' strokeWidth={1} style={{ marginBottom: 12 }} />
            <p style={{ fontSize: 18, fontWeight: 600, color: '#fff' }}>No hay comidas registradas</p>
            <p style={{ fontSize: 14 }}>Añade tu primera comida del día</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {dieta.map(item => (
              <div
                key={item.id}
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '2px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, cursor: 'pointer' }}
                onClick={() => setDetail(detail?.id === item.id ? null : item)}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4, color: '#fff' }}>
                    {item.nombre} {item.hora && <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontWeight: 400 }}>• {item.hora}</span>}
                  </div>
                  {/* Si el item está seleccionado muestro detalle, si no el resumen */}
                  {detail?.id === item.id ? (
                    <div style={{ display: 'flex', gap: 20, marginTop: 8, flexWrap: 'wrap' }}>
                      {[
                        { label: 'Calorías', value: `${item.calorias} kcal`, c: '#fb923c', icon: Flame },
                        { label: 'Proteínas', value: `${item.proteinas}g`, c: '#4ade80', icon: Beef },
                        { label: 'Carbos', value: `${item.carbos}g`, c: '#60a5fa', icon: Wheat },
                        { label: 'Grasas', value: `${item.grasas}g`, c: '#f472b6', icon: Droplets },
                      ].map(s => {
                        const Icon = s.icon;
                        return (
                          <div key={s.label} style={{ textAlign: 'center' }}>
                            <Icon size={16} color={s.c} strokeWidth={2} style={{ marginBottom: 4 }} />
                            <div style={{ fontWeight: 700, color: s.c }}>{s.value}</div>
                            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{s.label}</div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                      {item.calorias} kcal • {item.proteinas}g prot • {item.carbos}g carbos • {item.grasas}g grasas
                    </div>
                  )}
                </div>
                {/* Botones de editar y eliminar, paro la propagación para que no active el detail */}
                <div style={{ display: 'flex', gap: 8 }} onClick={e => e.stopPropagation()}>
                  <button onClick={() => handleEdit(item)} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 10, color: '#fff', cursor: 'pointer', padding: '8px 12px', display: 'flex', alignItems: 'center' }}>
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => deleteComida(item.id)} style={{ background: 'rgba(255,59,59,0.15)', border: '1px solid rgba(255,59,59,0.3)', borderRadius: 10, color: '#ff6b6b', cursor: 'pointer', padding: '8px 12px', display: 'flex', alignItems: 'center' }}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}