import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "gen-lang-client-0529885950",
  appId: "1:522972277528:web:9c4ff2fc7922a48ff30c6d",
  apiKey: "AIzaSyBpGTx5KaSk_zE-y7-P_JRNIoAK_g-F7jc",
  authDomain: "gen-lang-client-0529885950.firebaseapp.com",
  storageBucket: "gen-lang-client-0529885950.firebasestorage.app",
  messagingSenderId: "522972277528",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, "ai-studio-b05708ae-597d-4e20-a4b5-4a7ba2e4e7a7");
