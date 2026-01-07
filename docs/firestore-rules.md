# Firestore Rules and Indexes

This document explains the Firestore security rules and indexes used in the Payment Collection PWA.

## Security Rules Overview

The security rules implement Role-Based Access Control (RBAC) with two roles:

- **admin**: Full access to all resources
- **collector**: Limited access to own payments and customer data

### Helper Functions

```javascript
function isSignedIn() {
  return request.auth != null;
}

function isAdmin() {
  return isSignedIn() &&
         get(/databases/$(db)/documents/users/$(request.auth.uid)).data.role == 'admin';
}

function isCollector() {
  return isSignedIn() &&
         get(/databases/$(db)/documents/users/$(request.auth.uid)).data.role == 'collector';
}
```

### Collection Rules

#### users/{uid}

- **read**: Admin or own user
- **write**: Admin only

#### customers/{cid}

- **read**: Any signed-in user
- **write**: Admin only

#### invoices/{iid}

- **read**: Any signed-in user
- **write**: Admin only

#### payments/{pid}

- **read**: Admin or collector (own payments only)
- **create**: Signed-in users
  - Collectors: Can only create their own approved payments
  - Admins: Can create any payment
- **update**: Admin only (used for approving edits)
- **delete**: Admin only

## Indexes

### Composite Indexes Required

The application requires the following composite indexes:

1. **customers by date (for timeline)**
   - `customerId` (ASC)
   - `date` (DESC)

2. **payments by collector and date**
   - `collectorId` (ASC)
   - `date` (DESC)

3. **payments by status and date**
   - `status` (ASC)
   - `date` (DESC)

## Deploying Rules and Indexes

### Method 1: Via Firebase CLI

```bash
firebase deploy --only firestore
```

This will:

1. Deploy security rules from `firestore.rules`
2. Deploy indexes from `firestore.indexes.json`
3. Create indexes in Firestore (may take a few minutes to build)

### Method 2: Via Firebase Console

1. Go to [Firestore → Indexes](https://console.firebase.google.com/project/_/firestore/indexes)
2. Click "Add Index"
3. Add each composite index from `firestore.indexes.json`
4. Go to [Firestore → Rules](https://console.firebase.google.com/project/_/firestore/rules)
5. Copy contents of `firestore.rules`
6. Click "Publish"

## Testing Rules

Use Firestore rules emulator to test locally:

```bash
firebase emulators:start
```

Write tests in `functions/test/firestore.rules.test.js`:

```javascript
const firebase = require("@firebase/testing");

describe("Firestore rules", () => {
  const projectId = "test-project";
  const admin = firebase.initializeAdminApp({ projectId });
  const db = firebase.initializeTestApp({ projectId }).firestore();

  it("allows admin to write to customers", async () => {
    const adminDb = admin.firestore();
    await adminDb.collection("users").doc("admin").set({
      role: "admin",
    });

    const testDb = firebase
      .initializeTestApp({ projectId, auth: { uid: "admin" } })
      .firestore();

    await firebase.assertSucceeds(
      testDb.collection("customers").add({ name: "Test" }),
    );
  });
});
```

## Common Issues

### Error: "The query requires an index"

This error means a required composite index is missing:

1. Copy the error message from console
2. It will contain a link to create the missing index in Firebase Console
3. Click the link to create the index

### Error: "Missing or insufficient permissions"

This error indicates the security rules are blocking the operation:

1. Check the user's role in Firestore `users` collection
2. Verify the security rules are deployed correctly
3. Check Firebase Console for errors in the rules

### Error: "Index building"

New indexes take time to build. Operations that require the index will fail until it's ready:

1. Monitor index status in Firebase Console
2. Usually takes 1-5 minutes for simple indexes
3. May take up to 30 minutes for complex indexes

## Cloud Functions

The following Cloud Functions automatically update customer balances:

### onInvoiceCreate

When an invoice is created:

1. Reads customer's current balance
2. Adds invoice amount to balance
3. Updates customer document in transaction

### onPaymentCreate

When a payment is created:

1. Checks if payment status is `approved`
2. Reads customer's current balance
3. Subtracts payment amount from balance
4. Updates customer document in transaction

### onPaymentUpdate

When a payment is updated (admin approval):

1. Checks if payment is being approved (pending → approved)
2. Updates original payment with new values
3. Calculates balance difference
4. Updates customer balance in transaction
5. Deletes the pending payment clone

### onPaymentDelete

When a payment is deleted (admin only):

1. Checks if payment was `approved`
2. Reads customer's current balance
3. Adds payment amount back to balance
4. Updates customer document in transaction

## Balance Calculation Formula

Customer balance is calculated as:

```
currentBalance = Σ(invoices.amount) - Σ(approvedPayments.amount)
```

This formula is the single source of truth. Cloud Functions ensure it's always up-to-date.
