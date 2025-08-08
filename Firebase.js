// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCpdPlmTpT_mngDKSR5XhYdb68wCE21Ri4",
  authDomain: "reacr-exam.firebaseapp.com",
  projectId: "reacr-exam",
  storageBucket: "reacr-exam.firebasestorage.app",
  messagingSenderId: "866337088721",
  appId: "1:866337088721:web:33e4ce9ea1a3aff4cdd1f0",
  measurementId: "G-XVN2N5K7LB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);