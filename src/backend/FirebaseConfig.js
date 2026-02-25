// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCaTwOGJew1_XwNz5pn-gE-sD6JGR_9EPk",
  authDomain: "innovators-hub-music-cd94e.firebaseapp.com",
  projectId: "innovators-hub-music-cd94e",
  storageBucket: "innovators-hub-music-cd94e.firebasestorage.app",
  messagingSenderId: "647011746297",
  appId: "1:647011746297:web:aefba1bcf9b8090b9a3d28"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)