// src/firebase/index.ts
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, connectAuthEmulator, type Auth } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, type Firestore } from 'firebase/firestore';
import { getFirebaseConfig } from './config';

// Initializes and returns Firebase instances.
// Connects to emulators if in a development environment.
export function initializeFirebase(): { app: FirebaseApp; auth: Auth; firestore: Firestore } {
  const firebaseConfig = getFirebaseConfig();

  // Check if a Firebase app has already been initialized.
  const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  const auth = getAuth(app);
  const firestore = getFirestore(app);

  // Connect to emulators in development.
  // This must be done *after* getting the service instances.
  if (process.env.NODE_ENV === 'development') {
    // Make sure to have a try/catch block for each emulator connection.
    // This is to avoid errors if the emulators are not running.

    // Firestore Emulator
    try {
      connectFirestoreEmulator(firestore, 'localhost', 8080);
    } catch (e) {
      console.error('Failed to connect to Firestore emulator:', e);
    }

    // Auth Emulator
    try {
      connectAuthEmulator(auth, 'http://localhost:9099', {
        disableWarnings: true,
      });
    } catch (e) {
      console.error('Failed to connect to Auth emulator:', e);
    }
  }

  return { app, auth, firestore };
}

// Export hooks and providers
export * from './provider';
export * from './client-provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
