export type Role = "admin" | "collector";

export interface User {
  name: string;
  role: Role;
  username?: string;
  passwordHash?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Customer {
  name: string;
  phone: string | null;
  currentBalance: number;
  createdAt: number;
  updatedAt: number;
}

export interface Invoice {
  customerId: string;
  date: number;
  amount: number;
  fileUrl: string | null;
  createdBy: string;
  createdAt: number;
}

export type PaymentStatus = "approved" | "pending";

export interface Payment {
  customerId: string;
  collectorId: string;
  date: number;
  amount: number;
  status: PaymentStatus;
  originalPaymentId: string | null;
  createdBy: string;
  createdAt: number;
  updatedAt: number;
}

export interface PaymentWithCustomer extends Payment {
  customerName: string;
  customerPhone: string | null;
  customerCurrentBalance: number;
}

export interface InvoiceWithCustomer extends Invoice {
  customerName: string;
  customerPhone: string | null;
}

export interface TimelineItem {
  id: string;
  type: "invoice" | "payment" | "pending-edit";
  date: number;
  amount: number;
  customerName: string;
  status?: PaymentStatus;
  originalPaymentId?: string | null;
  runningBalance: number;
}

export interface FormData {
  [key: string]: unknown;
}
