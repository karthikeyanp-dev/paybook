import { useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { fuzzyMatch } from "../utils";
import { formatCurrency } from "../utils";

interface Customer {
  id: string;
  name: string;
  phone: string | null;
  currentBalance: number;
}

interface CustomerPickerProps {
  customers: Customer[];
  selectedCustomerId: string | null;
  onSelect: (customerId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const CustomerPicker = ({
  customers,
  selectedCustomerId,
  onSelect,
  isOpen,
  onClose,
}: CustomerPickerProps) => {
  const [query, setQuery] = useState("");

  const filteredCustomers = customers.filter(
    (customer) =>
      fuzzyMatch(customer.name, query) ||
      (customer.phone && fuzzyMatch(customer.phone, query)),
  );

  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);

  if (!isOpen) {
    if (!selectedCustomer) {
      return (
        <button
          type="button"
          onClick={() => onClose()}
          className="w-full rounded-lg border-2 border-dashed border-gray-300 p-6 text-center hover:border-primary-500 hover:bg-gray-50 dark:border-gray-600 dark:hover:border-primary-400 dark:hover:bg-gray-800"
        >
          <p className="text-lg font-medium text-gray-900 dark:text-white">
            Select Customer
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Choose a customer to continue
          </p>
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onClose()}
        className="w-full rounded-lg border-2 border-primary-200 bg-primary-50 p-6 text-left hover:bg-primary-100 dark:border-primary-700 dark:bg-primary-900/20 dark:hover:bg-primary-900/30"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {selectedCustomer.name}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {selectedCustomer.phone || "No phone number"}
            </p>
          </div>
          <div className="text-right">
            <p
              className={`text-lg font-bold ${
                selectedCustomer.currentBalance > 0
                  ? "text-danger-600 dark:text-danger-400"
                  : "text-success-600 dark:text-success-400"
              }`}
            >
              {formatCurrency(selectedCustomer.currentBalance)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Balance</p>
          </div>
        </div>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/50 p-4">
      <div className="mx-auto max-w-lg">
        <div className="card">
          <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Select Customer
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <XMarkIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          <div className="p-4">
            <div className="relative mb-4">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input w-full pl-10"
                autoFocus
              />
            </div>

            <div className="max-h-96 space-y-2 overflow-y-auto">
              {filteredCustomers.length === 0 ? (
                <div className="py-8 text-center text-gray-500 dark:text-gray-400">
                  <p>No customers found</p>
                </div>
              ) : (
                filteredCustomers.map((customer) => (
                  <button
                    key={customer.id}
                    type="button"
                    onClick={() => onSelect(customer.id)}
                    className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                      selectedCustomerId === customer.id
                        ? "border-primary-500 bg-primary-50 dark:border-primary-400 dark:bg-primary-900/20"
                        : "border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {customer.name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {customer.phone || "No phone number"}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p
                            className={`font-bold ${
                              customer.currentBalance > 0
                                ? "text-danger-600 dark:text-danger-400"
                                : "text-success-600 dark:text-success-400"
                            }`}
                          >
                            {formatCurrency(customer.currentBalance)}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Balance
                          </p>
                        </div>
                        <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
