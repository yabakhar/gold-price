import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDeJ8c9TvyLKyPZTPpkZTtlWCw-eS2ssDw",
  authDomain: "goldprice-001.firebaseapp.com",
  projectId: "goldprice-001",
  storageBucket: "goldprice-001.appspot.com",
  messagingSenderId: "735104541210",
  appId: "1:735104541210:android:36ac6a750c7616b024e7a3",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
