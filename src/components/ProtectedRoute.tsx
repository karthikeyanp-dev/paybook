import { useAuth } from "../hooks/useAuth";
import { AuthLoading } from "./AuthLoading";
import { Login } from "./Login";
import type { Role } from "../types";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

export const ProtectedRoute = ({
  children,
  allowedRoles,
}: ProtectedRouteProps) => {
  const { isAuthenticated, role, signInCollector, uid } = useAuth();

  if (!isAuthenticated || !uid) {
    return <AuthLoading />;
  }

  if (role === "collector") {
    return <Login onLogin={signInCollector} />;
  }

  if (allowedRoles && !allowedRoles.includes(role as Role)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Access Denied
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            You don't have permission to view this page.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
