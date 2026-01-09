// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDP7IxxpRUb73VNLRGmtPCUVKClVuk-_ls",
    authDomain: "medireach-mvp.firebaseapp.com",
    projectId: "medireach-mvp",
    storageBucket: "medireach-mvp.appspot.com",
    messagingSenderId: "279834062436",
    appId: "1:279834062436:web:d69bee76c90b548c27b971"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
