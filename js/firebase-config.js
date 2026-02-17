// Firebase Configuration
// Replace these values with your own Firebase project credentials
// Get these from: Firebase Console > Project Settings > General > Your apps > Web app

  const firebaseConfig = {
    apiKey: "AIzaSyBJrtGRDNtO-Le14J9FimVZnHY7MAZRy74",
    authDomain: "relaxwalk-catalog.firebaseapp.com",
    projectId: "relaxwalk-catalog",
    storageBucket: "relaxwalk-catalog.firebasestorage.app",
    messagingSenderId: "88197140049",
    appId: "1:88197140049:web:c3d4cba8339f2d50fc3270",
    measurementId: "G-GQMPY9P0ZN"
  };

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get database reference
const database = firebase.database();

// Get auth reference (for admin panel)
const auth = firebase.auth();
