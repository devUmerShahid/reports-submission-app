// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvIGm750Jfou8MgqRDRCUQJKkaFNyDu2c",
  authDomain: "test-report-app-5ed17.firebaseapp.com",
  projectId: "test-report-app-5ed17",
  storageBucket: "test-report-app-5ed17.firebasestorage.app",
  messagingSenderId: "1006926432653",
  appId: "1:1006926432653:web:272a63e6b0ace625d555c4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);