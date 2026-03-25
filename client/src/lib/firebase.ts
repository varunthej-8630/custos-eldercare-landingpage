import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyBpPi8zbQTcOHv6v-FmqQo3FvbColbYMiM",
    authDomain: "custos-eldercare.firebaseapp.com",
    projectId: "custos-eldercare",
    storageBucket: "custos-eldercare.firebasestorage.app",
    messagingSenderId: "599227614564",
    appId: "1:599227614564:web:9ef5458351f2721c116671",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);