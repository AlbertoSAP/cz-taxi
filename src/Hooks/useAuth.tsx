import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  type User,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, database } from "../lib/firebase";
import type { IUser } from "../interfaces/IUser";
import { get, ref, set } from "firebase/database";
import type { ISession } from "../interfaces/ISession";
import { updateSession } from "../utils/updateSession";

interface UseAuthReturn {
  user: null | (Partial<User> & { role?: "passenger" | "driver" });
  loading: boolean;
  error: string | null;
  register: (
    email: string,
    password: string,
    userData: Omit<IUser, "user_id" | "email">,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  clearError: () => void;
  logout: () => Promise<void>;
}

const aditionalUserData = async (uid: string) => {
  try {
    const snapshot = await get(ref(database, `users/${uid}`));
    return snapshot.exists() ? snapshot.val() : null;
  } catch (error) {
    console.error("Error fetching user data:", error);
    return null;
  }
};
export const useAuth = (): UseAuthReturn => {
  const [user, setUser] = useState<
    User | null | (Partial<User> & { role?: "passenger" | "driver" })
  >(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const additionalData = await aditionalUserData(firebaseUser.uid);
        console.log({ firebaseUser });

        setUser({ ...firebaseUser, role: additionalData?.role });
        updateSession({
          user_id: firebaseUser?.uid ?? "",
          status: true,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const register = async (
    email: string,
    password: string,
    userData: Omit<IUser, "user_id" | "email">,
  ): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: userData.name,
        });
      }

      const firebaseUser = userCredential.user;

      const newUser: IUser = {
        user_id: firebaseUser.uid,
        email: firebaseUser.email || email,
        ...userData,
      };

      await set(ref(database, `users/${firebaseUser.uid}`), newUser);
      const sessionRef = ref(database, `session/${firebaseUser.uid}`);

      await set(sessionRef, {
        user_id: firebaseUser.uid,
        status: true,
      } as ISession);
    } catch (err: unknown) {
      setError(String(err));
      console.log("Error al crear usuario:", { err });
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOGIN
  const login = async (email: string, password: string): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      const val = await aditionalUserData(auth.currentUser?.uid || "");
      setUser({ ...auth.currentUser, role: val.role });
    } catch (err: unknown) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOGOUT
  const logout = async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      await updateSession({
        user_id: auth.currentUser?.uid ?? "",
        status: false,
      });
      await signOut(auth);
      setUser(null); // opcional, onAuthStateChanged lo hará igual
    } catch (err: unknown) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  const clearError = (): void => {
    setError(null);
  };

  return {
    user,
    loading,
    error,
    register,
    login,
    logout,
    clearError,
  };
};
