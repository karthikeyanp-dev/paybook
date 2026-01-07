import {
  MoonIcon,
  SunIcon,
  ArrowRightOnRectangleIcon,
  BellIcon,
} from "@heroicons/react/24/outline";
import { useThemeStore } from "../store";
import { Button } from "./Button";
import { useAuth } from "../hooks/useAuth";

interface HeaderProps {
  showNotificationBadge?: boolean;
}

export const Header = ({ showNotificationBadge = false }: HeaderProps) => {
  const { isDark, toggleTheme } = useThemeStore();
  const { name, signOut, role } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              Payment Collection
            </h1>
            {role === "admin" && (
              <span className="ml-2 inline-flex items-center rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-800 dark:bg-primary-900 dark:text-primary-200">
                Admin
              </span>
            )}
            {name && (
              <span className="ml-4 hidden text-sm text-gray-600 dark:text-gray-400 sm:block">
                Hello, {name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {role === "admin" && (
              <div className="relative">
                <Button variant="ghost" className="relative p-2">
                  <BellIcon className="h-6 w-6" />
                  {showNotificationBadge && (
                    <span className="absolute right-0 top-0 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-danger-500"></span>
                    </span>
                  )}
                </Button>
              </div>
            )}

            <Button variant="ghost" onClick={toggleTheme} className="p-2">
              {isDark ? (
                <SunIcon className="h-6 w-6" />
              ) : (
                <MoonIcon className="h-6 w-6" />
              )}
            </Button>

            <Button
              variant="ghost"
              onClick={signOut}
              className="p-2"
              title="Sign out"
            >
              <ArrowRightOnRectangleIcon className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
