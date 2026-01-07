import * as admin from "firebase-admin";
import * as serviceAccount from "../service-account.json" assert { type: "json" };

const args = process.argv.slice(2);

if (args.length < 1) {
  console.log("Usage: node createFirstAdmin.js <name>");
  console.log('Example: node createFirstAdmin.js "Admin User"');
  process.exit(1);
}

const adminName = args[0];

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount.default),
});

const db = admin.firestore();
const auth = admin.auth();

async function createFirstAdmin() {
  try {
    // Create Firebase Auth user
    const authUser = await auth.createAnonymousUser();

    const uid = authUser.uid;

    // Create Firestore user document
    const userDoc = {
      name: adminName,
      role: "admin",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    await db.collection("users").doc(uid).set(userDoc);

    console.log("✅ First admin created successfully!");
    console.log(`UID: ${uid}`);
    console.log(`Name: ${adminName}`);
    console.log(`Role: admin`);
    console.log("");
    console.log("You can now sign in as this admin user.");
    console.log("To create collectors, use the admin dashboard.");
  } catch (error) {
    console.error("Error creating first admin:", error);
    process.exit(1);
  }
}

createFirstAdmin().then(() => process.exit(0));
