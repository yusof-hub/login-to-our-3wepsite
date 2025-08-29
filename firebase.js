// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAYkXkziP26LVyaZD4OuAs7pu-rMNIh-FU",
  authDomain: "log-in-e46ad.firebaseapp.com",
  projectId: "log-in-e46ad",
  storageBucket: "log-in-e46ad.firebasestorage.app",
  messagingSenderId: "183876677639",
  appId: "1:183876677639:web:213dbc07e480eb2924baa2",
  measurementId: "G-880V2HFHCV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


// Initialize Firebase
firebase.initializeApp(firebaseConfig);
window.auth = firebase.auth();
window.db = firebase.firestore();