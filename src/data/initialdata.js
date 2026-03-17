export const initialUsers = [
  {
    id: 1,
    email: "alvaro@fittrack.com",
    username: "Alvaro",
    password: "1234",
    avatar: null,
  }
];

export const initialDieta = [
  { id: 1, userId: 1, nombre: "Desayuno", calorias: 450, proteinas: 25, carbos: 60, grasas: 12, hora: "08:00" },
  { id: 2, userId: 1, nombre: "Almuerzo", calorias: 700, proteinas: 45, carbos: 80, grasas: 18, hora: "14:00" },
  { id: 3, userId: 1, nombre: "Cena", calorias: 500, proteinas: 35, carbos: 50, grasas: 15, hora: "21:00" },
];

export const initialEjercicios = [
  { id: 1, userId: 1, nombre: "Press Banca", musculo: "Pecho", series: 4, reps: 10, peso: 80, notas: "" },
  { id: 2, userId: 1, nombre: "Sentadilla", musculo: "Piernas", series: 4, reps: 8, peso: 100, notas: "" },
  { id: 3, userId: 1, nombre: "Peso Muerto", musculo: "Espalda", series: 3, reps: 6, peso: 120, notas: "" },
];

export const initialRutinas = [
  {
    id: 1,
    nombre: "Full Body Principiante",
    nivel: "Principiante",
    dias: 3,
    descripcion: "Rutina completa para quienes empiezan. Trabaja todos los grupos musculares.",
    ejercicios: ["Sentadilla", "Press Banca", "Remo con barra", "Press militar", "Curl bíceps"]
  },
  {
    id: 2,
    nombre: "Push Pull Legs",
    nivel: "Intermedio",
    dias: 6,
    descripcion: "División clásica PPL. Máxima frecuencia y volumen.",
    ejercicios: ["Press banca", "Fondos", "Press militar", "Dominadas", "Peso muerto", "Sentadilla"]
  },
  {
    id: 3,
    nombre: "Arnold Split",
    nivel: "Avanzado",
    dias: 6,
    descripcion: "La rutina del mismísimo Arnold. Para atletas con experiencia sólida.",
    ejercicios: ["Press inclinado", "Aperturas", "Press militar", "Jalón al pecho", "Remo sentado", "Peso muerto rumano"]
  },
  {
    id: 4,
    nombre: "HIIT Cardio",
    nivel: "Intermedio",
    dias: 4,
    descripcion: "Alta intensidad para quemar grasa y mejorar el acondicionamiento físico.",
    ejercicios: ["Burpees", "Mountain climbers", "Saltos al cajón", "Sprints", "Kettlebell swings"]
  }
];

export const initialSuple = [
  { id: 1, userId: 1, nombre: "Proteína Whey", marca: "Optimum Nutrition", dosis: "30g", momento: "Post-entreno", stock: 20 },
  { id: 2, userId: 1, nombre: "Creatina", marca: "MyProtein", dosis: "5g", momento: "Diario", stock: 60 },
  { id: 3, userId: 1, nombre: "Omega 3", marca: "Solgar", dosis: "2 cápsulas", momento: "Con comida", stock: 90 },
];