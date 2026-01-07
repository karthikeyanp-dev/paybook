import { useEffect } from "react";
import {
  onAuthStateChanged,
  signInAnonymously,
  signInWithCustomToken,
} from "firebase/auth";
import type { User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";
import { useAuthStore } from "../store";
import { httpsCallable } from "firebase/functions";
import { getFunctions } from "firebase/functions";

export const useAuth = () => {
  const { uid, role, name, setAuth, clearAuth } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser: User | null) => {
        if (firebaseUser) {
          try {
            const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
            if (userDoc.exists()) {
              const userData = userDoc.data();
              setAuth(
                firebaseUser.uid,
                userData.role as "admin" | "collector",
                userData.name,
              );
            } else {
              clearAuth();
            }
          } catch (error) {
            console.error("Error fetching user data:", error);
            clearAuth();
          }
        } else {
          clearAuth();
        }
      },
    );

    return () => unsubscribe();
  }, [setAuth, clearAuth]);

  const signInAnonymous = async () => {
    try {
      await signInAnonymously(auth);
    } catch (error) {
      console.error("Error signing in anonymously:", error);
      throw error;
    }
  };

  const signInCollector = async (username: string, password: string) => {
    try {
      const functions = getFunctions();
      const createCustomTokenFn = httpsCallable(functions, "createCustomToken");
      const result = await createCustomTokenFn({ username, password });
      const { customToken } = result.data as { customToken: string };
      await signInWithCustomToken(auth, customToken);
    } catch (error) {
      console.error("Error signing in collector:", error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await auth.signOut();
      clearAuth();
    } catch (error) {
      console.error("Error signing out:", error);
      throw error;
    }
  };

  return {
    uid,
    role,
    name,
    isAuthenticated: !!uid,
    signInAnonymous,
    signInCollector,
    signOut,
  };
};
