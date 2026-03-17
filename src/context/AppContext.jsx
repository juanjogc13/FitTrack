import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, onSnapshot, query, where
} from 'firebase/firestore';
import { initialRutinas } from '../data/initialdata';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dieta, setDieta] = useState([]);
  const [ejercicios, setEjercicios] = useState([]);
  const [suplementos, setSuplementos] = useState([]);
  const [rutinas] = useState(initialRutinas);
  const [loading, setLoading] = useState(true);

  // Escuchar cambios de sesión
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser({
          id: user.uid,
          email: user.email,
          username: user.displayName || user.email,
        });
      } else {
        setCurrentUser(null);
        setDieta([]);
        setEjercicios([]);
        setSuplementos([]);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // Escuchar datos en tiempo real cuando hay usuario
  useEffect(() => {
    if (!currentUser) return;

    const qDieta = query(collection(db, 'dieta'), where('userId', '==', currentUser.id));
    const unsubDieta = onSnapshot(qDieta, snap => {
      setDieta(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const qEjercicios = query(collection(db, 'ejercicios'), where('userId', '==', currentUser.id));
    const unsubEjercicios = onSnapshot(qEjercicios, snap => {
      setEjercicios(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const qSuple = query(collection(db, 'suplementos'), where('userId', '==', currentUser.id));
    const unsubSuple = onSnapshot(qSuple, snap => {
      setSuplementos(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubDieta();
      unsubEjercicios();
      unsubSuple();
    };
  }, [currentUser]);

  // AUTH
  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { ok: true };
    } catch (e) {
      return { ok: false, error: 'Usuario o contraseña incorrectos' };
    }
  };

  const register = async (email, username, password) => {
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  };

  const logout = async () => {
    await signOut(auth);
    setSidebarOpen(false);
  };

  // DIETA
  const addComida = async (item) => {
    await addDoc(collection(db, 'dieta'), { ...item, userId: currentUser.id });
  };

  const updateComida = async (id, item) => {
    await updateDoc(doc(db, 'dieta', id), item);
  };

  const deleteComida = async (id) => {
    await deleteDoc(doc(db, 'dieta', id));
  };

  // EJERCICIOS
  const addEjercicio = async (item) => {
    await addDoc(collection(db, 'ejercicios'), { ...item, userId: currentUser.id });
  };

  const updateEjercicio = async (id, item) => {
    await updateDoc(doc(db, 'ejercicios', id), item);
  };

  const deleteEjercicio = async (id) => {
    await deleteDoc(doc(db, 'ejercicios', id));
  };

  // SUPLEMENTOS
  const addSuplemento = async (item) => {
    await addDoc(collection(db, 'suplementos'), { ...item, userId: currentUser.id });
  };

  const updateSuplemento = async (id, item) => {
    await updateDoc(doc(db, 'suplementos', id), item);
  };

  const deleteSuplemento = async (id) => {
    await deleteDoc(doc(db, 'suplementos', id));
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0f0f0f'
      }}>
        <div style={{
          color: '#c8f135',
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 32,
          letterSpacing: 4
        }}>
          FIT<span style={{ color: '#fff' }}>TRACK</span>
        </div>
      </div>
    );
  }

  return (
    <AppContext.Provider value={{
      currentUser,
      login,
      register,
      logout,
      sidebarOpen,
      setSidebarOpen,
      dieta,
      addComida,
      updateComida,
      deleteComida,
      ejercicios,
      addEjercicio,
      updateEjercicio,
      deleteEjercicio,
      rutinas,
      suplementos,
      addSuplemento,
      updateSuplemento,
      deleteSuplemento,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);