
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  "projectId": "studio-4683730927-b8a87",
  "appId": "1:426448936312:web:cd4f8ecff581bf13d87c8d",
  "storageBucket": "studio-4683730927-b8a87.firebasestorage.app",
  "apiKey": "AIzaSyCn57TF8m4RUywkb_oNgcMnJhTq4R4sjzQ",
  "authDomain": "studio-4683730927-b8a87.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "426448936312"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
