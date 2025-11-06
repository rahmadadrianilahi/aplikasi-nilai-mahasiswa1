import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCiNytb8_Os_QxSIjE7eeq5PTyhxRwN8fo",
  authDomain: "aplikasi-input-nilai-mah-55074.firebaseapp.com",
  projectId: "aplikasi-input-nilai-mah-55074",
  storageBucket: "aplikasi-input-nilai-mah-55074.firebasestorage.app",
  messagingSenderId: "1007170168610",
  appId: "1:1007170168610:web:56aa6c1a4c7f1141eda77b",
  measurementId: "G-SKW4F1CNYW"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };