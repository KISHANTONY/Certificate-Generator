import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCAwGd9Sf-G3qLUbn3I-FMgtUBXQoCfyJg",
    authDomain: "certificate-generator-af59f.firebaseapp.com",
    projectId: "certificate-generator-af59f",
    storageBucket: "certificate-generator-af59f.firebasestorage.app",
    messagingSenderId: "210690476929",
    appId: "1:210690476929:web:c929f6f2c675212f8a3680",
    measurementId: "G-V83DV1LXGF"
  };
  

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore Database
export const db = getFirestore(app);
