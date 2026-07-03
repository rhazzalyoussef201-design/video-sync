import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDQ7Cn-qk0pjlGu4kIyUh0qQSnh9DETCbU",
    authDomain: "ultrakuma-f1723.firebaseapp.com",
    projectId: "ultrakuma-f1723",
    storageBucket: "ultrakuma-f1723.firebasestorage.app",
    messagingSenderId: "617243451289",
    appId: "1:617243451289:web:6fa63e14ca6dac2dcdfd08"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };