import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA0vqM9mdXDo7F4Kq3daBWhxoHMaiY8-nE",
  authDomain: "pmj-hmsj.firebaseapp.com",
  projectId: "pmj-hmsj",
  storageBucket: "pmj-hmsj.firebasestorage.app",
  messagingSenderId: "226296836721",
  appId: "1:226296836721:web:59909d626e4208a6e6e1d0",
  measurementId: "G-BZ4QJW3LHT",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
