// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC9Ruu4r06OTNkAkH6Y4KF6ZbWbU5sIZ0s",
  authDomain: "dipsites-de8dd.firebaseapp.com",
  projectId: "dipsites-de8dd",
  storageBucket: "dipsites-de8dd.appspot.com",
  messagingSenderId: "797503489825",
  appId: "1:797503489825:web:b0a55a929e4d2bf9c72060",
  measurementId: "G-XECBLYSVSP"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

