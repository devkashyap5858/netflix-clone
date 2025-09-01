// Import Firebase functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  createUserWithEmailAndPassword,   // for signup
  getAuth,                          // for authentication
  signInWithEmailAndPassword,       // for login
  signOut                           // for logout
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore"; // for database

// Firebase config (from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyAbZlLdzpMcS7kFyySOjClVCj9zIQA2fYA",
  authDomain: "netflix-clone-1ab6e.firebaseapp.com",
  projectId: "netflix-clone-1ab6e",
  storageBucket: "netflix-clone-1ab6e.appspot.com",   // fixed ".app" -> ".appspot.com"
  messagingSenderId: "439248911122",
  appId: "1:439248911122:web:1e37a7575b32a4bcd311cb",
  measurementId: "G-4BL4N5EDN4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Get Firebase Auth & Firestore instances
const auth = getAuth(app);
const db = getFirestore(app);

// ------------------- SIGNUP FUNCTION -------------------
const signup = async (name , email , password) => {
  try {
    // Create new user with email & password
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user; // user details after signup

    // Save extra user info in Firestore (like name, email, provider)
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });

  } catch (error) {
    console.error(error);   // show error in console
    alert(error.message);   // show error on screen
  }
};

// ------------------- LOGIN FUNCTION -------------------
const login = async (email, password) => {
  try {
    // Sign in user with email & password
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error(error);
    alert(error.message);
  }
};

// ------------------- LOGOUT FUNCTION -------------------
const logout = () => {
  return signOut(auth); // Firebase signOut function
};

// Export functions & Firebase instances
export { auth, db, login, signup, logout };
