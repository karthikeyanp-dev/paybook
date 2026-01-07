import { useState } from "react";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../hooks/useAuth";
import { CustomerPicker } from "./CustomerPicker";
import { NumericKeypad } from "./NumericKeypad";
import { addDoc, serverTimestamp } from "firebase/firestore";
import { collections } from "../lib/firestore";
import { triggerHaptic } from "../utils";

export interface Customer {
  id: string;
  name: string;
  phone: string | null;
  currentBalance: number;
}

interface AddPaymentProps {
  customers: Customer[];
  onPaymentAdded?: () => void;
}

export const AddPayment = ({ customers, onPaymentAdded }: AddPaymentProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(
    null,
  );
  const [amount, setAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { uid } = useAuth();

  const handleConfirm = async () => {
    if (!selectedCustomerId || !amount || !uid) return;

    try {
      setIsSubmitting(true);
      await addDoc(collections.payments, {
        customerId: selectedCustomerId,
        collectorId: uid,
        amount: parseFloat(amount),
        date: Date.now(),
        status: "approved",
        originalPaymentId: null,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      triggerHaptic("success");
      setIsOpen(false);
      setSelectedCustomerId(null);
      setAmount("");
      onPaymentAdded?.();
    } catch (error) {
      console.error("Error adding payment:", error);
      triggerHaptic("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setSelectedCustomerId(null);
    setAmount("");
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-4 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg hover:bg-primary-700 active:scale-95 md:bottom-8"
          aria-label="Add Payment"
        >
          <PlusIcon className="h-8 w-8" />
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/50">
          <div className="mx-auto min-h-full max-w-lg bg-white dark:bg-gray-900">
            <div className="sticky top-0 border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
              <div className="flex items-center justify-between p-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Add Payment
                </h2>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  disabled={isSubmitting}
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                </button>
              </div>
            </div>

            <div className="space-y-6 p-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Customer
                </label>
                <CustomerPicker
                  customers={customers}
                  selectedCustomerId={selectedCustomerId}
                  onSelect={setSelectedCustomerId}
                  isOpen={!selectedCustomerId}
                  onClose={() => {
                    if (selectedCustomerId) setIsOpen(true);
                  }}
                />
              </div>

              {selectedCustomerId && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Date
                    </label>
                    <input
                      type="date"
                      value={new Date().toISOString().split("T")[0]}
                      className="input w-full"
                      disabled
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Amount
                    </label>
                    <NumericKeypad
                      value={amount}
                      onChange={setAmount}
                      onConfirm={handleConfirm}
                      confirmText={isSubmitting ? "Adding..." : "Add Payment"}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
