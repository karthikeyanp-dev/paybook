import { useEffect, useState } from "react";
import { AddPayment } from "./AddPayment";
import { PaymentList } from "./PaymentList";
import { useAuth } from "../hooks/useAuth";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  getDocs,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import type { Customer } from "./AddPayment";
import type { Payment } from "./PaymentList";

export const CollectorDashboard = () => {
  const { uid } = useAuth();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;

    const fetchCustomers = async () => {
      try {
        const customersSnapshot = await getDocs(collection(db, "customers"));
        const customersData = customersSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Customer[];
        setCustomers(customersData);
      } catch (error) {
        console.error("Error fetching customers:", error);
      }
    };

    fetchCustomers();

    const paymentsQuery = query(
      collection(db, "payments"),
      where("collectorId", "==", uid),
      orderBy("date", "desc"),
    );

    const unsubscribe = onSnapshot(
      paymentsQuery,
      (snapshot) => {
        const paymentsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Payment[];
        setPayments(paymentsData);
        setLoading(false);
      },
      (error) => {
        console.error("Error listening to payments:", error);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [uid]);

  const handleEdit = (paymentId: string) => {
    console.log("Edit payment:", paymentId);
  };

  return (
    <div className="min-h-screen pb-24">
      <div className="mx-auto max-w-lg">
        <div className="p-4">
          <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
            Recent Payments
          </h1>

          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4">
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-3 w-24 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
                  </div>
                  <div className="h-6 w-24 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
                </div>
              ))}
            </div>
          ) : (
            <PaymentList payments={payments} onEdit={handleEdit} />
          )}
        </div>
      </div>

      <AddPayment customers={customers} />
    </div>
  );
};
