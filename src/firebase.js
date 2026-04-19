import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDVCONH_3IwcoNVQA5GdTzeDyQHVTOJ-gg',
  authDomain: 'we-create-the-future.firebaseapp.com',
  projectId: 'we-create-the-future',
  storageBucket: 'we-create-the-future.firebasestorage.app',
  messagingSenderId: '818662633194',
  appId: '1:818662633194:web:9adbcaf4697e4218a9b193',
  measurementId: 'G-N3FCGPCEF8',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported && firebaseConfig.measurementId) {
      getAnalytics(app);
    }
  });
}
