// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCVXI29Kl6jgJjAxuEfmOPIbDHjXcF-Ue8",
  authDomain: "medisense-ai-1f942.firebaseapp.com",
  projectId: "medisense-ai-1f942",
  storageBucket: "medisense-ai-1f942.appspot.com",
  messagingSenderId: "802841186532",
  appId: "1:802841186532:web:51a73d448c15c0ae109cf1",
  measurementId: "G-GG8EP0744C"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// // src/firebase.js
// import { initializeApp } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: "YOUR_KEY",
//   authDomain: "YOUR_PROJECT.firebaseapp.com",
//   projectId: "YOUR_PROJECT_ID",
//   appId: "YOUR_APP_ID",
// };

// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const googleProvider = new GoogleAuthProvider();
