// Suplementacion.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Pill, Plus, X, Pencil, Trash2, AlertTriangle, CheckCircle } from 'lucide-react';

// Momentos del día en los que se puede tomar el suplemento
const momentos = ['Pre-entreno', 'Intra-entreno', 'Post-entreno', 'Con desayuno', 'Con comida', 'Antes de dormir', 'Diario'];
const emptyForm = { nombre: '', marca: '', dosis: '', momento: 'Post-entreno', stock: '' };

export default function Suplementacion({ navigate }) {
  const { suplementos, addSuplemento, updateSuplemento, deleteSuplemento } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [detail, setDetail] = useState(null);

  const handleSave = async () => {
    if (!form.nombre) return;
    if (editId) { await updateSuplemento(editId, form); setEditId(null); }
    else await addSuplemento(form);
    setForm(emptyForm);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setForm({ ...item });
    setEditId(item.id);
    setShowForm(true);
    setDetail(null);
  };

  const inputStyle = {
    width: '100%', padding: '10px 12px',
    background: 'rgba(255,255,255,0.1)',
    border: '2px solid rgba(255,255,255,0.2)',
    borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box'
  };

  // Devuelve el color según el nivel de stock
  const stockColor = (s) => {
    const n = Number(s);
    if (n <= 5) return '#f87171';  // rojo = stock muy bajo
    if (n <= 20) return '#fb923c'; // naranja = stock medio
    return '#4ade80';              // verde = stock ok
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, backgroundImage: 'url(/gym.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, background: 'rgba(0,0,0,0.6)' }} />

      <div style={{ position: 'relative', zIndex: 2, padding: '32px 24px', maxWidth: 900, margin: '0 auto' }}>

        {/* Cabecera con título y botón de añadir */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>Suplementación</h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>Controla tus suplementos y stock</p>
          </div>
          <button
            onClick={() => { setShowForm(!showForm); setForm(emptyForm); setEditId(null); }}
            style={{ padding: '12px 24px', background: '#c8f135', color: '#1a1a1a', border: 'none', borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            {showForm ? <><X size={16} /> Cancelar</> : <><Plus size={16} /> Añadir suplemento</>}
          </button>
        </div>

        {/* Aviso de stock bajo si algún suplemento tiene 5 o menos unidades */}
        {suplementos.some(s => Number(s.stock) <= 5) && (
          <div style={{ background: 'rgba(248,113,113,0.12)', border: '1px solid rgba(248,113,113,0.3)', borderRadius: 14, padding: '14px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
            <AlertTriangle size={20} color='#f87171' />
            <div>
              <strong style={{ color: '#f87171' }}>Stock bajo: </strong>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
                {suplementos.filter(s => Number(s.stock) <= 5).map(s => s.nombre).join(', ')}
              </span>
            </div>
          </div>
        )}

        {/* Formulario para añadir o editar suplemento */}
        {showForm && (
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '2px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: 28, marginBottom: 28 }}>
            <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 20, color: '#fff' }}>{editId ? 'Editar suplemento' : 'Nuevo suplemento'}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))', gap: 16 }}>
              {[
                { key: 'nombre', label: 'Nombre', type: 'text' },
                { key: 'marca', label: 'Marca', type: 'text' },
                { key: 'dosis', label: 'Dosis', type: 'text' },
                { key: 'stock', label: 'Stock (días/unidades)', type: 'number' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4, display: 'block' }}>{f.label}</label>
                  <input type={f.type} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#c8f135'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.2)'} />
                </div>
              ))}
              {/* Select para el momento de toma */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 4, display: 'block' }}>Momento</label>
                <select value={form.momento} onChange={e => setForm(p => ({ ...p, momento: e.target.value }))} style={{ ...inputStyle, cursor: 'pointer' }}>
                  {momentos.map(m => <option key={m} value={m} style={{ background: '#1a1a1a' }}>{m}</option>)}
                </select>
              </div>
            </div>
            <button onClick={handleSave} style={{ marginTop: 20, padding: '12px 32px', background: '#c8f135', color: '#1a1a1a', border: 'none', borderRadius: 50, fontWeight: 700, cursor: 'pointer' }}>
              {editId ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        )}

        {/* Lista de suplementos o mensaje vacío */}
        {suplementos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'rgba(255,255,255,0.6)' }}>
            <Pill size={48} color='rgba(255,255,255,0.2)' strokeWidth={1} style={{ marginBottom: 12 }} />
            <p style={{ fontSize: 18, fontWeight: 600, color: '#fff' }}>No hay suplementos registrados</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {suplementos.map(item => (
              <div key={item.id}
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '2px solid rgba(255,255,255,0.15)', borderRadius: 18, padding: '22px', cursor: 'pointer', transition: 'border-color 0.2s' }}
                onClick={() => setDetail(detail?.id === item.id ? null : item)}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#c8f135'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 17, color: '#fff' }}>{item.nombre}</div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{item.marca}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
                    <button onClick={() => handleEdit(item)} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 8, cursor: 'pointer', padding: '6px 8px', display: 'flex', alignItems: 'center', color: '#fff' }}>
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => deleteSuplemento(item.id)} style={{ background: 'rgba(255,59,59,0.15)', border: '1px solid rgba(255,59,59,0.25)', borderRadius: 8, cursor: 'pointer', padding: '6px 8px', display: 'flex', alignItems: 'center', color: '#ff6b6b' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                {/* Chips con el momento y la dosis */}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: detail?.id === item.id ? 14 : 0 }}>
                  <span style={{ fontSize: 12, padding: '4px 10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>{item.momento}</span>
                  <span style={{ fontSize: 12, padding: '4px 10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>{item.dosis}</span>
                </div>
                {/* Barra de stock visible solo al expandir */}
                {detail?.id === item.id && (
                  <div style={{ paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ height: '100%', borderRadius: 4, background: stockColor(item.stock), width: `${Math.min(100, (Number(item.stock) / 100) * 100)}%`, transition: 'width 0.5s' }} />
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: stockColor(item.stock), flexShrink: 0 }}>{item.stock} uds</span>
                    </div>
                    {/* Icono y mensaje según el nivel de stock */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                      {Number(item.stock) <= 5
                        ? <><AlertTriangle size={13} color='#f87171' /><span style={{ fontSize: 12, color: '#f87171' }}>Stock bajo — reponer pronto</span></>
                        : <><CheckCircle size={13} color='#4ade80' /><span style={{ fontSize: 12, color: '#4ade80' }}>Stock disponible</span></>
                      }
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