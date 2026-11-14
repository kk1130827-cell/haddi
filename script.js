


// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";

import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-analytics.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";


// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDPmK3dA8HpwQnYOXXhpLFDOo8p5j1tIyE",
    authDomain: "sing1-bf587.firebaseapp.com",
    projectId: "sing1-bf587",
    storageBucket: "sing1-bf587.firebasestorage.app",
    messagingSenderId: "532960160845",
    appId: "1:202960160845:web:05e5f2d8bc8fb87c89c004",
    measurementId: "G-27KGD1E1SK"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


// Initialize Authentication
const auth = getAuth(app);


// Signup Form
const signupForm = document.getElementById("signupForm");

const message = document.getElementById("message");


signupForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    // Get Input Values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;


    // Check Password
    if (password !== confirmPassword) {

        message.style.color = "red";
        message.textContent = "Passwords do not match!";

        return;
    }


    try {

        // Create Account
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );


        // Save User Name
        await updateProfile(userCredential.user, {
            displayName: name
        });


        message.style.color = "green";

        message.textContent = "Account Created Successfully!";


        signupForm.reset();


        console.log("User Registered:", userCredential.user);


    } catch (error) {

        message.style.color = "red";

        message.textContent = error.message;

        console.log(error);

    }

});


