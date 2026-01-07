import { PencilIcon } from "@heroicons/react/24/outline";
import { formatCurrency, formatDateTime } from "../utils";

export interface Payment {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  date: number;
  status: "approved" | "pending";
}

interface PaymentListProps {
  payments: Payment[];
  onEdit?: (paymentId: string) => void;
}

export const PaymentList = ({ payments, onEdit }: PaymentListProps) => {
  if (payments.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500 dark:text-gray-400">No payments yet</p>
        <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
          Tap the + button to add your first payment
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      {payments.map((payment) => (
        <div
          key={payment.id}
          className="flex items-center justify-between p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <div className="flex-1">
            <p className="font-semibold text-gray-900 dark:text-white">
              {payment.customerName}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {formatDateTime(payment.date)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-lg font-bold text-success-600 dark:text-success-400">
                -{formatCurrency(payment.amount)}
              </p>
              {payment.status === "pending" && (
                <p className="text-xs text-warning-600 dark:text-warning-400">
                  Pending approval
                </p>
              )}
            </div>
            {onEdit && payment.status !== "pending" && (
              <button
                type="button"
                onClick={() => onEdit(payment.id)}
                className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300"
                aria-label="Edit payment"
              >
                <PencilIcon className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
