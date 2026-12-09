
import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";

// FIREBASE KONFIGURÁCIÓ
const firebaseConfig = {
    apiKey: "AIzaSyB5jF30kj2JV3D2JvzvTTnnBE-gPImUg4I",
    authDomain: "suliproject-3a0ca.firebaseapp.com",
    projectId: "suliproject-3a0ca",
    storageBucket: "suliproject-3a0ca.firebasestorage.app",
    messagingSenderId: "468160903862",
    appId: "1:468160903862:web:622b6e304ad8c8ded50417",
    measurementId: "G-L8XRLCQ40S"
};

// FIREBASE INDÍTÁSA
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener("DOMContentLoaded", () => {

    // HTML ELEMEK
    const loginBtn = document.getElementById("loginBtn");
    const profileBtn = document.getElementById("iconsprofieBtn");
    const userEmail = document.getElementById("userEmail");
    const logoutBtn = document.getElementById("logoutBtn");

    // MODÁLIS ABLAK
    const loginModal = document.createElement("div");
    loginModal.classList.add("login-modal");

    loginModal.innerHTML = `
        <div class="login-box">

            <button class="close-login" type="button">
                &times;
            </button>

            <h1 id="modalTitle">BEJELENTKEZÉS</h1>

            <form id="loginForm">

                <input
                    type="email"
                    id="username"
                    placeholder="E-mail cím"
                    autocomplete="email"
                    required
                >

                <input
                    type="password"
                    id="password"
                    placeholder="Jelszó"
                    autocomplete="current-password"
                    minlength="6"
                    required
                >

                <button type="submit" class="submit-login">
                    BEJELENTKEZÉS
                </button>

            </form>

            <p id="loginMessage"></p>

            <p class="switch-auth">
                Még nincs fiókod?
                <a href="#" id="switchAuth">Regisztráció</a>
            </p>

        </div>
    `;

    document.body.appendChild(loginModal);

    const closeBtn = loginModal.querySelector(".close-login");
    const loginForm = loginModal.querySelector("#loginForm");
    const message = loginModal.querySelector("#loginMessage");
    const modalTitle = loginModal.querySelector("#modalTitle");
    const submitBtn = loginForm.querySelector(".submit-login");
    const switchAuth = loginModal.querySelector("#switchAuth");
    const passwordInput = loginModal.querySelector("#password");

    // AKTUÁLIS MÓD
    let isRegisterMode = false;

    // BEJELENTKEZÉS / REGISZTRÁCIÓ VÁLTÁS
    function updateAuthMode() {

        message.textContent = "";

        if (isRegisterMode) {

            modalTitle.textContent = "REGISZTRÁCIÓ";

            submitBtn.textContent = "REGISZTRÁCIÓ";

            switchAuth.textContent = "Bejelentkezés";

            switchAuth.parentElement.firstChild.textContent =
                "Van már fiókod? ";

            passwordInput.autocomplete = "new-password";

        } else {

            modalTitle.textContent = "BEJELENTKEZÉS";

            submitBtn.textContent = "BEJELENTKEZÉS";

            switchAuth.textContent = "Regisztráció";

            switchAuth.parentElement.firstChild.textContent =
                "Még nincs fiókod? ";

            passwordInput.autocomplete = "current-password";

        }

    }

    switchAuth.addEventListener("click", (e) => {

        e.preventDefault();

        isRegisterMode = !isRegisterMode;

        loginForm.reset();

        updateAuthMode();

    });

    // ABLAK MEGNYITÁSA
    function openLogin() {

        message.textContent = "";

        loginModal.classList.add("active");

    }

    // ABLAK BEZÁRÁSA
    function closeLogin() {

        loginModal.classList.remove("active");

    }

    loginBtn.addEventListener("click", openLogin);

    profileBtn.addEventListener("click", openLogin);

    closeBtn.addEventListener("click", closeLogin);

    // HÁTTÉRRE KATTINTÁS
    loginModal.addEventListener("click", (e) => {

        if (e.target === loginModal) {
            closeLogin();
        }

    });

    // ESC BILLENTYŰ
    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {
            closeLogin();
        }

    });

    // BEJELENTKEZÉS ÉS REGISZTRÁCIÓ
    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = loginModal.querySelector("#username").value.trim();

        const password = passwordInput.value;

        message.style.color = "#ff4444";

        message.textContent = isRegisterMode
            ? "Regisztráció folyamatban..."
            : "Bejelentkezés folyamatban...";

        submitBtn.disabled = true;

        try {

            if (isRegisterMode) {

                // REGISZTRÁCIÓ
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

                message.style.color = "#4caf50";

                message.textContent =
                    "Sikeres regisztráció! Üdvözlünk!";

            } else {

                // BEJELENTKEZÉS
                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

                message.style.color = "#4caf50";

                message.textContent =
                    "Sikeres bejelentkezés!";

            }

            loginForm.reset();

            setTimeout(() => {

                closeLogin();

                message.textContent = "";

                // Következő megnyitáskor login mód
                isRegisterMode = false;

                updateAuthMode();

            }, 1200);

        } catch (error) {

            console.error("Firebase hiba:", error);

            message.style.color = "#ff4444";

            switch (error.code) {

                case "auth/invalid-credential":
                    message.textContent =
                        "Hibás e-mail cím vagy jelszó!";
                    break;

                case "auth/user-not-found":
                    message.textContent =
                        "Ez a felhasználó nem található!";
                    break;

                case "auth/wrong-password":
                    message.textContent =
                        "Hibás jelszó!";
                    break;

                case "auth/email-already-in-use":
                    message.textContent =
                        "Ezzel az e-mail címmel már létezik fiók!";
                    break;

                case "auth/weak-password":
                    message.textContent =
                        "A jelszónak legalább 6 karakter hosszúnak kell lennie!";
                    break;

                case "auth/invalid-email":
                    message.textContent =
                        "Érvénytelen e-mail cím!";
                    break;

                case "auth/too-many-requests":
                    message.textContent =
                        "Túl sok próbálkozás! Próbáld később!";
                    break;

                case "auth/network-request-failed":
                    message.textContent =
                        "Nincs internetkapcsolat!";
                    break;

                case "auth/operation-not-allowed":
                    message.textContent =
                        "A regisztráció nincs engedélyezve a Firebase-ben!";
                    break;

                default:
                    message.textContent =
                        "Hiba történt a művelet során!";
            }

        } finally {

            submitBtn.disabled = false;

        }

    });

    // BEJELENTKEZÉSI ÁLLAPOT FIGYELÉSE
    onAuthStateChanged(auth, (user) => {

        if (user) {

            loginBtn.style.display = "none";

            profileBtn.style.display = "none";

            userEmail.style.display = "inline-block";

            userEmail.textContent = user.email;

            logoutBtn.style.display = "inline-block";

        } else {

            loginBtn.style.display = "inline-block";

            profileBtn.style.display = "flex";

            userEmail.style.display = "none";

            userEmail.textContent = "";

            logoutBtn.style.display = "none";

        }

    });

    // KIJELENTKEZÉS
    logoutBtn.addEventListener("click", async () => {

        try {

            await signOut(auth);

            closeLogin();

        } catch (error) {

            console.error("Kijelentkezési hiba:", error);

            alert("Nem sikerült kijelentkezni!");

        }

    });

});
