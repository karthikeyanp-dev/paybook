import { useEffect } from "react";
import { useAuth } from "./hooks/useAuth";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Login } from "./components/Login";
import { AuthLoading } from "./components/AuthLoading";
import { Header } from "./components/Header";
import { CollectorDashboard } from "./components/CollectorDashboard";
import { useAuthStore } from "./store";

function App() {
  const { isAuthenticated, signInAnonymous, uid } = useAuth();
  const { role } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated && !uid) {
      signInAnonymous();
    }
  }, [isAuthenticated, uid, signInAnonymous]);

  if (!isAuthenticated) {
    return <AuthLoading />;
  }

  if (role === "collector") {
    return <Login onLogin={async () => {}} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main>
        <ProtectedRoute allowedRoles={["admin"]}>
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Admin features coming soon...
            </p>
          </div>
        </ProtectedRoute>

        <ProtectedRoute allowedRoles={["collector"]}>
          <CollectorDashboard />
        </ProtectedRoute>
      </main>
    </div>
  );
}

export default App;
