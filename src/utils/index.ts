import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (timestamp: number): string => {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(timestamp));
};

export const formatTime = (timestamp: number): string => {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(timestamp));
};

export const formatDateTime = (timestamp: number): string => {
  return `${formatDate(timestamp)} ${formatTime(timestamp)}`;
};

export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number,
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const triggerHaptic = (
  type: "success" | "error" | "warning" | "light" = "light",
) => {
  if ("vibrate" in navigator) {
    switch (type) {
      case "success":
        navigator.vibrate([100, 50, 100]);
        break;
      case "error":
        navigator.vibrate([200, 100, 200]);
        break;
      case "warning":
        navigator.vibrate([100, 50, 50, 50]);
        break;
      case "light":
      default:
        navigator.vibrate(50);
        break;
    }
  }
};

export const fuzzyMatch = (text: string, query: string): boolean => {
  const normalizedText = text.toLowerCase();
  const normalizedQuery = query.toLowerCase();

  let queryIndex = 0;
  let textIndex = 0;

  while (
    queryIndex < normalizedQuery.length &&
    textIndex < normalizedText.length
  ) {
    if (normalizedQuery[queryIndex] === normalizedText[textIndex]) {
      queryIndex++;
    }
    textIndex++;
  }

  return queryIndex === normalizedQuery.length;
};

export const calculateBalance = (
  invoices: { amount: number }[],
  payments: { amount: number; status: string }[],
): number => {
  const totalInvoices = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const approvedPayments = payments
    .filter((p) => p.status === "approved")
    .reduce((sum, p) => sum + p.amount, 0);
  return totalInvoices - approvedPayments;
};
