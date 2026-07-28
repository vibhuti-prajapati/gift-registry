import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey) {
  // Helps distinguish "you forgot .env.local" from a genuine Firebase bug,
  // and stops us from calling getAuth() below with an empty key.
  console.warn(
    '[firebase] NEXT_PUBLIC_FIREBASE_API_KEY is missing. Did you create ' +
    '.env.local from .env.local.example and restart `npm run dev`? ' +
    '(Next.js only reads env files on startup, not on hot reload.)'
  );
}

// Reuse the app instance across hot reloads / multiple imports
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);

// getAuth() validates the API key immediately and throws if it's missing
// or malformed. The public wishlist page only needs Firestore, not Auth,
// so we don't want a bad/missing key to crash every page — only the
// admin pages that actually call auth functions should fail in that case.
let authInstance = null;
try {
  authInstance = firebaseConfig.apiKey ? getAuth(app) : null;
} catch (err) {
  console.warn('[firebase] Auth failed to initialize:', err.message);
}
export const auth = authInstance;
export const googleProvider = new GoogleAuthProvider();

export const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export function isAdminEmail(email) {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}
