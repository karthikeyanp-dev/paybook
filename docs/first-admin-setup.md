# First Admin Setup Guide

This guide will walk you through setting up the first admin user for the Payment Collection PWA.

## Prerequisites

1. Firebase project created
2. Firebase CLI installed (`npm install -g firebase-tools`)
3. Service account key downloaded from Firebase Console

## Steps

### 1. Download Service Account Key

1. Go to [Firebase Console → Project Settings → Service Accounts](https://console.firebase.google.com/project/_/settings/serviceaccounts/adminsdk)
2. Click "Generate new private key"
3. Save the JSON file as `service-account.json` in the root directory of your project
4. **Important**: Add `service-account.json` to `.gitignore` (already included)

### 2. Create First Admin User

Run the following command to create the first admin user:

```bash
npm run bootstrap:first-admin
```

You'll be prompted for the admin's name:

```bash
node scripts/createFirstAdmin.js "Admin User Name"
```

This will:

1. Create an anonymous Firebase Auth user
2. Create a user document in Firestore with role `admin`
3. Output the user's UID

### 3. Verify Admin Creation

You can verify the admin was created by:

1. Go to Firebase Console → Firestore → `users` collection
2. You should see a document with:
   - `role: "admin"`
   - `name: "Admin User Name"`
   - `createdAt` and `updatedAt` timestamps

### 4. Sign In as Admin

1. Open the application in your browser
2. You'll be automatically signed in as the admin user
3. The app will display "Admin" badge next to your name

## Creating Collectors

Once you have admin access, you can create collector users through the admin dashboard (feature coming soon).

For now, you can create collectors manually in Firestore:

```javascript
// In Firebase Console or via script
{
  name: "John Doe",
  role: "collector",
  username: "john",
  passwordHash: "<bcrypt hash of password>",
  createdAt: admin.firestore.FieldValue.serverTimestamp(),
  updatedAt: admin.firestore.FieldValue.serverTimestamp()
}
```

**Note**: The password should be hashed using bcrypt. Use a script like:

```javascript
import bcrypt from "bcryptjs";
const passwordHash = await bcrypt.hash("password123", 10);
```

## Troubleshooting

### Error: "User not found"

- Make sure the Firebase Auth user was created successfully
- Check the Firestore `users` collection for the document

### Error: "Permission denied"

- Verify Firebase Security Rules are deployed
- Check that the service account has admin privileges

### Error: "Service account not found"

- Ensure `service-account.json` exists in the root directory
- Verify the file path in the script

## Next Steps

1. [Set up Firestore indexes](./firestore-rules.md)
2. [Deploy Firebase configuration](#deploying)
3. [Test collector login](./collector-quick-start.md)

## Deploying

After creating the first admin, deploy the Firebase configuration:

```bash
firebase deploy --only firestore
firebase deploy --only hosting
```

This will deploy:

- Firestore security rules and indexes
- Hosting with the built React application
