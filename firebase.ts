import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDaEhLTKuc-EJ3aR0FZwjyC0y9OQLzZHSo",
  authDomain: "brickfeeed.firebaseapp.com",
  projectId: "brickfeeed",
  storageBucket: "brickfeeed.firebasestorage.app",
  messagingSenderId: "362750944049",
  appId: "1:362750944049:web:b39bc1c28a806464040610",
  measurementId: "G-RPBXE5ZYH4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();