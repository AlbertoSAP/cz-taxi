// Espera a que Firebase determine el estado de autenticación
import { auth } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

export const waitForAuth = (): Promise<boolean> => {
  return new Promise((resolve) => {
    // Suscribe a cambios de autenticación
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe(); // Detiene la suscripción
      resolve(!!user); // Retorna true si hay usuario autenticado
    });
  });
};
