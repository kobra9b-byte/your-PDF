/**
 * Firebase client configuration.
 * Includes runtime validation and debug logging.
 */

if (typeof window !== 'undefined') {
  console.log("Initializing Firebase with API KEY:", process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? "CONFIGURED ✅" : "MISSING ❌");
  
  if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
    throw new Error("Missing Firebase API Key 🚨. Please check your environment variables.");
  }
}

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
