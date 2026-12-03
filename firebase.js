/* =========================================================
   FIREBASE SETTINGS
   These values are NOT secret. Your data is protected by the
   security rules, not by hiding this block.
   ========================================================= */
export const firebaseConfig = {
  apiKey: "AIzaSyBA5mF_2PEa2BRkKdG9FGK6hWI7CWBOGak",
  authDomain: "mcan-lodge.firebaseapp.com",
  projectId: "mcan-lodge",
  storageBucket: "mcan-lodge.firebasestorage.app",
  messagingSenderId: "1081898182214",
  appId: "1:1081898182214:web:0fff94076f696f5cff0c47"
};
/* ======================= END OF SETTINGS ======================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc,
  deleteDoc, onSnapshot, query, orderBy, limit, where, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, signOut, sendPasswordResetEmail, updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const configured = !String(firebaseConfig.apiKey).startsWith("PASTE");
const app = configured ? initializeApp(firebaseConfig) : null;
export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;

export {
  collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc,
  onSnapshot, query, orderBy, limit, where, serverTimestamp,
  onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut, sendPasswordResetEmail, updateProfile
};
