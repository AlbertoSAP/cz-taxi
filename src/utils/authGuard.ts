// Función para proteger rutas en lógica backend o utilidades
import { auth } from "../lib/firebase";

export const requireAuth = async () => {
  // Si no hay usuario autenticado, lanza error
  if (!auth.currentUser) {
    throw new Error("UNAUTHORIZED");
  }
};
