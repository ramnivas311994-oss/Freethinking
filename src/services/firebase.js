import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCnXKIyGRcJzbXJqa3Z9g6Vk5YJn1WaVLo",
  authDomain: "communityhub-a1f78.firebaseapp.com",
  projectId: "communityhub-a1f78",
  storageBucket: "communityhub-a1f78.firebasestorage.app",
  messagingSenderId: "690132106193",
  appId: "1:690132106193:web:2d53598a9a945b7ae6fef0",
  measurementId: "G-JKSSM4TT4F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth & DB services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
