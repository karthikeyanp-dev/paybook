import { DocumentCheckIcon } from "@heroicons/react/24/outline";

export const AuthLoading = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <DocumentCheckIcon className="mx-auto h-16 w-16 animate-pulse text-primary-600 dark:text-primary-400" />
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Loading...
        </p>
      </div>
    </div>
  );
};
