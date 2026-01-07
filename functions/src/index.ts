import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import bcrypt from "bcryptjs";

const db = admin.firestore();
const auth = admin.auth();

export const onInvoiceCreate = functions.firestore
  .document("invoices/{invoiceId}")
  .onCreate(async (snap, context) => {
    const invoice = snap.data();
    const { customerId, amount } = invoice;

    try {
      await db.runTransaction(async (transaction) => {
        const customerRef = db.collection("customers").doc(customerId);
        const customerDoc = await transaction.get(customerRef);

        if (!customerDoc.exists) {
          throw new Error("Customer does not exist");
        }

        const currentBalance = customerDoc.data()?.currentBalance || 0;
        transaction.update(customerRef, {
          currentBalance: currentBalance + amount,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
      });
    } catch (error) {
      console.error(
        "Error updating customer balance on invoice create:",
        error,
      );
      throw error;
    }
  });

export const onPaymentCreate = functions.firestore
  .document("payments/{paymentId}")
  .onCreate(async (snap, context) => {
    const payment = snap.data();
    const { customerId, amount, status } = payment;

    // Only update balance for approved payments
    if (status !== "approved") {
      return null;
    }

    try {
      await db.runTransaction(async (transaction) => {
        const customerRef = db.collection("customers").doc(customerId);
        const customerDoc = await transaction.get(customerRef);

        if (!customerDoc.exists) {
          throw new Error("Customer does not exist");
        }

        const currentBalance = customerDoc.data()?.currentBalance || 0;
        transaction.update(customerRef, {
          currentBalance: currentBalance - amount,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
      });
    } catch (error) {
      console.error(
        "Error updating customer balance on payment create:",
        error,
      );
      throw error;
    }
  });

export const onPaymentUpdate = functions.firestore
  .document("payments/{paymentId}")
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    // Handle approval of pending edits
    if (before.status === "pending" && after.status === "approved") {
      const originalPaymentId = after.originalPaymentId;

      if (!originalPaymentId) {
        throw new Error("Pending payment must reference original payment");
      }

      try {
        await db.runTransaction(async (transaction) => {
          const originalPaymentRef = db
            .collection("payments")
            .doc(originalPaymentId);
          const originalPaymentDoc = await transaction.get(originalPaymentRef);

          if (!originalPaymentDoc.exists) {
            throw new Error("Original payment does not exist");
          }

          const originalData = originalPaymentDoc.data();
          const originalAmount = originalData?.amount || 0;
          const originalDate = originalData?.date;
          const originalCustomerId = originalData?.customerId;

          // Calculate the difference
          const amountDiff = after.amount - originalAmount;

          // Update original payment with new values
          transaction.update(originalPaymentRef, {
            amount: after.amount,
            date: after.date,
            customerId: after.customerId,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          });

          // Update customer balance if amount changed
          if (amountDiff !== 0 && originalCustomerId) {
            const customerRef = db
              .collection("customers")
              .doc(originalCustomerId);
            const customerDoc = await transaction.get(customerRef);

            if (customerDoc.exists) {
              const currentBalance = customerDoc.data()?.currentBalance || 0;
              transaction.update(customerRef, {
                currentBalance: currentBalance - amountDiff,
                updatedAt: admin.firestore.FieldValue.serverTimestamp(),
              });
            }
          }

          // Delete the pending edit payment
          transaction.delete(change.after.ref);
        });
      } catch (error) {
        console.error("Error approving pending payment edit:", error);
        throw error;
      }
    }

    return null;
  });

export const onPaymentDelete = functions.firestore
  .document("payments/{paymentId}")
  .onDelete(async (snap, context) => {
    const payment = snap.data();
    const { customerId, amount, status } = payment;

    // Only restore balance for approved payments
    if (status !== "approved") {
      return null;
    }

    try {
      await db.runTransaction(async (transaction) => {
        const customerRef = db.collection("customers").doc(customerId);
        const customerDoc = await transaction.get(customerRef);

        if (!customerDoc.exists) {
          throw new Error("Customer does not exist");
        }

        const currentBalance = customerDoc.data()?.currentBalance || 0;
        transaction.update(customerRef, {
          currentBalance: currentBalance + amount,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
      });
    } catch (error) {
      console.error(
        "Error updating customer balance on payment delete:",
        error,
      );
      throw error;
    }
  });

export const createCustomToken = functions.https.onCall(
  async (data, context) => {
    const { username, password } = data;

    if (!username || !password) {
      throw new functions.https.HttpsError(
        "invalid-argument",
        "Username and password are required",
      );
    }

    try {
      // Find user by username
      const usersSnapshot = await db
        .collection("users")
        .where("username", "==", username)
        .where("role", "==", "collector")
        .limit(1)
        .get();

      if (usersSnapshot.empty) {
        throw new functions.https.HttpsError("not-found", "User not found");
      }

      const userDoc = usersSnapshot.docs[0];
      const userData = userDoc.data();
      const uid = userDoc.id;

      // Verify password
      if (!userData.passwordHash) {
        throw new functions.https.HttpsError(
          "failed-precondition",
          "User has no password set",
        );
      }

      const passwordMatch = await bcrypt.compare(
        password,
        userData.passwordHash,
      );
      if (!passwordMatch) {
        throw new functions.https.HttpsError(
          "unauthenticated",
          "Invalid password",
        );
      }

      // Generate custom token
      const customToken = await auth.createCustomToken(uid);

      return { customToken };
    } catch (error) {
      if (error instanceof functions.https.HttpsError) {
        throw error;
      }
      console.error("Error creating custom token:", error);
      throw new functions.https.HttpsError("internal", "Internal server error");
    }
  },
);
