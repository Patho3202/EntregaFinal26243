import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCw7wKEzyVmXluZZN-M1I08IO-JHkzwODQ",
  authDomain: "compumundo-react-b57b7.firebaseapp.com",
  projectId: "compumundo-react-b57b7",
  storageBucket: "compumundo-react-b57b7.firebasestorage.app",
  messagingSenderId: "692252850534",
  appId: "1:692252850534:web:f38f0087b2220b8bd6f0a7",
  measurementId: "G-2LH4Q2RQQJ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);