// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getDatabase } from "firebase/database";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCVkxdGrQTpNm9vzYMtVFvxh9gaY2b-t7Q",
  authDomain: "namlo-ride-simulator.firebaseapp.com",
  databaseURL:
    "https://namlo-ride-simulator-default-rtdb.firebaseio.com/",
  projectId: "namlo-ride-simulator",
  storageBucket: "namlo-ride-simulator.firebasestorage.app",
  messagingSenderId: "675097462292",
  appId: "1:675097462292:web:8453d4403193ea430a4901"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);