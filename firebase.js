// Firebase App
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyBQHw6akJjaauT7mbLUCBu-O31AzsBiX8g",
  authDomain: "focus-tracker-af2d2.firebaseapp.com",
  projectId: "focus-tracker-af2d2",
  storageBucket: "focus-tracker-af2d2.firebasestorage.app",
  messagingSenderId: "519732832852",
  appId: "1:519732832852:web:3fa681876b30b40d311bc1"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export { app, auth, db };