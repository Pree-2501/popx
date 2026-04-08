

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBk2Zp7NgqcVPLtGEO21tuhjdugxz_rCcc",
  authDomain: "popx-588c9.firebaseapp.com",
  projectId: "popx-588c9",
  storageBucket: "popx-588c9.firebasestorage.app",
  messagingSenderId: "226693015109",
  appId: "1:226693015109:web:b7c9970067ce5ef6faa52c",
  measurementId: "G-TBZV2C0RY1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services and EXPORT them
export const auth = getAuth(app);
export const db = getFirestore(app);