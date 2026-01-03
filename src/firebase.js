import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyC-D4YdPTMJqzbfYVnCtgKEyrtrZ4d9NDs",
    authDomain: "vazoo-b3a2a.firebaseapp.com",
    projectId: "vazoo-b3a2a",
    storageBucket: "vazoo-b3a2a.firebasestorage.app",
    messagingSenderId: "995883272586",
    appId: "1:995883272586:web:dac4981253855f49f5a073",
    measurementId: "G-KWDE1796M6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
