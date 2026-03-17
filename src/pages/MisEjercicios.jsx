// MisEjercicios.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Dumbbell, Plus, X, Pencil, Trash2, StickyNote } from 'lucide-react';

// Lista de grupos musculares disponibles
const musculos = ['Pecho', 'Espalda', 'Hombros', 'Bíceps', 'Tríceps', 'Piernas', 'Glúteos', 'Abdominales', 'Cardio', 'Otro'];
const emptyForm = { nombre: '', musculo: 'Pecho', series: '', reps: '', peso: '', notas: '' };

export default function MisEjercicios({ navigate }) {
  const { ejercicios, addEjercicio, updateEjercicio, deleteEjercicio } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [detail, setDetail] = useState(null);
  // Filtro activo para mostrar solo ejercicios de un músculo
  const [filterMusculo, setFilterMusculo] = useState('Todos');

  const handleSave = async () => {
    if (!form.nombre) return;
    if (editId) { await updateEjercicio(editId, form); setEditId(null); }
    else await addEjercicio(form);
    setForm(emptyForm);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setForm({ ...item });
    setEditId(item.id);
    setShowForm(true);
    setDetail(null);
  };

  // Filtro los ejercicios según el músculo seleccionado
  const filtered = filterMusculo === 'Todos' ? ejercicios : ejercicios.filter(e => e.musculo === filterMusculo);

  const inputStyle = {
    width: '100%', padding: '10px 12px',
    background: 'rgba(255,255,255,0.1)',
    border: '2px solid rgba(255,255,255,0.2)',
    borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box'
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, backgroundImage: 'url(/gym.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, background: 'rgba(0,0,0,0.6)' }} />

      <div style={{ position: 'relative', zIndex: 2, padding: '32px 24px', maxWidth: 900, margin: '0 auto' }}>

        {/* Cabecera con título y botón */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>Mis Ejercicios</h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>{ejercicios.length} ejercicios registrados</p>
          </div>
          <button
            onClick={() => { setShowForm(!showForm); setForm(emptyForm); setEditId(null); }}
            style={{ padding: '12px 24px', background: '#c8f135', color: '#1a1a1a', border: 'none', borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            {showForm ? <><X size={16} /> Cancelar</> : <><Plus size={16} /> Añadir ejercicio</>}
          </button>
        </div>

        {/* Filtros por grupo muscular */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
          {['Todos', ...musculos].map(m => (
            <button key={m} onClick={() => setFilterMusculo(m)} style={{
              padding: '8px 16px', borderRadius: 50, fontSize: 13, fontWeight: 600,
              background: filterMusculo === m ? '#c8f135' : 'rgba(255,255,255,0.1)',
              color: filterMusculo === m ? '#1a1a1a' : '#fff',
              border: `2px solid ${filterMusculo === m ? '#c8f135' : 'rgba(255,255,255,0.2)'}`,
              cursor: 'pointer',
            }}>{m}</button>
          ))}
        </div>

        {/* Formulario de nuevo ejercicio */}
        {showForm && (
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '2px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: 28, marginBottom: 28 }}>
            <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 20, color: '#fff' }}>{editId ? 'Editar ejercicio' : 'Nuevo ejercicio'}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))', gap: 16 }}>
              {[
                { key: 'nombre', label: 'Nombre', type: 'text' },
                { key: 'series', label: 'Series', type: 'number' },
                { key: 'reps', label: 'Repeticiones', type: 'number' },
                { key: 'peso', label: 'Peso (kg)', type: 'number' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4, display: 'block' }}>{f.label}</label>
                  <input type={f.type} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#c8f135'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.2)'} />
                </div>
              ))}
              {/* Select de músculo */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4, display: 'block' }}>Músculo</label>
                <select value={form.musculo} onChange={e => setForm(p => ({ ...p, musculo: e.target.value }))} style={{ ...inputStyle, cursor: 'pointer' }}>
                  {musculos.map(m => <option key={m} value={m} style={{ background: '#1a1a1a' }}>{m}</option>)}
                </select>
              </div>
            </div>
            {/* Campo de notas aparte porque ocupa más espacio */}
            <div style={{ marginTop: 12 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4, display: 'block' }}>Notas</label>
              <textarea value={form.notas} onChange={e => setForm(p => ({ ...p, notas: e.target.value }))} rows={2} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Observaciones opcionales..." />
            </div>
            <button onClick={handleSave} style={{ marginTop: 20, padding: '12px 32px', background: '#c8f135', color: '#1a1a1a', border: 'none', borderRadius: 50, fontWeight: 700, cursor: 'pointer' }}>
              {editId ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        )}

        {/* Lista de ejercicios filtrados */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'rgba(255,255,255,0.6)' }}>
            <Dumbbell size={48} color='rgba(255,255,255,0.2)' strokeWidth={1} style={{ marginBottom: 12 }} />
            <p style={{ fontSize: 18, fontWeight: 600, color: '#fff' }}>No hay ejercicios</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {filtered.map(item => (
              <div key={item.id}
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '2px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: '20px', cursor: 'pointer', transition: 'border-color 0.2s' }}
                onClick={() => setDetail(detail?.id === item.id ? null : item)}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#c8f135'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', background: 'rgba(200,241,53,0.15)', color: '#c8f135', borderRadius: 20, border: '1px solid rgba(200,241,53,0.3)' }}>
                    {item.musculo}
                  </span>
                  <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
                    <button onClick={() => handleEdit(item)} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 8, cursor: 'pointer', padding: '6px 8px', display: 'flex', alignItems: 'center', color: '#fff' }}>
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => deleteEjercicio(item.id)} style={{ background: 'rgba(255,59,59,0.15)', border: '1px solid rgba(255,59,59,0.25)', borderRadius: 8, cursor: 'pointer', padding: '6px 8px', display: 'flex', alignItems: 'center', color: '#ff6b6b' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 12, color: '#fff' }}>{item.nombre}</div>
                {/* Stats del ejercicio: series, reps y peso */}
                <div style={{ display: 'flex', gap: 16 }}>
                  {[{ label: 'Series', value: item.series }, { label: 'Reps', value: item.reps }, { label: 'Peso', value: `${item.peso}kg` }].map(s => (
                    <div key={s.label} style={{ textAlign: 'center' }}>
                      <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>{s.value}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                {/* Notas visibles solo cuando el item está expandido */}
                {detail?.id === item.id && item.notas && (
                  <div style={{ marginTop: 12, padding: '10px 12px', background: 'rgba(255,255,255,0.08)', borderRadius: 10, fontSize: 13, color: 'rgba(255,255,255,0.7)', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <StickyNote size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                    {item.notas}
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