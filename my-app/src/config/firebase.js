import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"
import { getFirestore } from 'firebase/firestore'


const firebaseConfig = {
  apiKey: "AIzaSyCwQOFa-6b4faNqGFAea1jkXUXCuknvJTY",
  authDomain: "p-task-dbe29.firebaseapp.com",
  projectId: "p-task-dbe29",
  storageBucket: "p-task-dbe29.firebasestorage.app",
  messagingSenderId: "960756401481",
  appId: "1:960756401481:web:2c26b71c49fce623424698",
  measurementId: "G-FLBNMY7NTL"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)