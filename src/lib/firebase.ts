import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCWtQ2c6flEOjEwhM8esDdosSrmMYeBs1k",
  authDomain: "taxiapp-8f54b.firebaseapp.com",
  projectId: "taxiapp-8f54b",
  storageBucket: "taxiapp-8f54b.firebasestorage.app",
  messagingSenderId: "413193992996",
  appId: "1:413193992996:web:22fca5cd8aaf0d51ff51b1",
  measurementId: "G-0PNK0ZS8NT",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
