import { collection, doc } from "firebase/firestore";
import { db } from "./firebase";

export { db };

export const collections = {
  users: collection(db, "users"),
  customers: collection(db, "customers"),
  invoices: collection(db, "invoices"),
  payments: collection(db, "payments"),
};

export const docRef = {
  user: (uid: string) => doc(db, "users", uid),
  customer: (customerId: string) => doc(db, "customers", customerId),
  invoice: (invoiceId: string) => doc(db, "invoices", invoiceId),
  payment: (paymentId: string) => doc(db, "payments", paymentId),
};
