import { createContext, useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut
} from "firebase/auth";

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    function signup(email, password) {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    function login(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    function logout() {
        return signOut(auth);
    }

    useEffect(() => {
        let mounted = true;

        // Force stop loading after 2 seconds (failsafe for invalid config)
        const timer = setTimeout(() => {
            if (mounted) setLoading(false);
        }, 2000);

        // Safety check if auth is not initialized properly
        if (!auth) {
            setLoading(false);
            return;
        }

        try {
            const unsubscribe = onAuthStateChanged(auth,
                (user) => {
                    if (mounted) {
                        setCurrentUser(user);
                        setLoading(false);
                        clearTimeout(timer);
                    }
                },
                (error) => {
                    console.error("Auth Error:", error);
                    if (mounted) setLoading(false);
                }
            );
            return () => {
                mounted = false;
                clearTimeout(timer);
                unsubscribe();
            };
        } catch (error) {
            console.error("Auth Initialization Error:", error);
            if (mounted) setLoading(false);
        }
    }, [auth]);

    const value = {
        currentUser,
        signup,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {loading ? (
                <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ fontSize: '1.5rem', color: '#00A676', fontWeight: 'bold' }}>Loading MediReach...</div>
                </div>
            ) : children}
        </AuthContext.Provider>
    );
}

export function ProtectedRoute({ children }) {
    const { currentUser } = useAuth();

    if (!currentUser) {
        return <Navigate to="/signin" replace />;
    }

    return children;
}
