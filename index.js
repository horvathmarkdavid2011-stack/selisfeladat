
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

// ==========================================
// FIREBASE KONFIGURÁCIÓ
// ==========================================

const firebaseConfig = {
    apiKey: "AIzaSyB5jF30kj2JV3D2JvzvTTnnBE-gPImUg4I",
    authDomain: "suliproject-3a0ca.firebaseapp.com",
    projectId: "suliproject-3a0ca",
    storageBucket: "suliproject-3a0ca.firebasestorage.app",
    messagingSenderId: "468160903862",
    appId: "1:468160903862:web:622b6e304ad8c8ded50417",
    measurementId: "G-L8XRLCQ40S"
};

// ==========================================
// FIREBASE INDÍTÁSA
// ==========================================

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ==========================================
// HTML ELEMEK
// ==========================================

const loginBtn = document.getElementById("loginBtn");
const profileBtn = document.getElementById("iconsprofieBtn");
const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

// ==========================================
// LOGIN MODÁLIS ABLAK
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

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

    let isRegisterMode = false;

    // ==========================================
    // MÓDVÁLTÁS
    // ==========================================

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

    // ==========================================
    // ABLAK MEGNYITÁSA
    // ==========================================

    function openLogin() {

        message.textContent = "";

        loginModal.classList.add("active");

    }

    // ==========================================
    // ABLAK BEZÁRÁSA
    // ==========================================

    function closeLogin() {

        loginModal.classList.remove("active");

    }

    if (loginBtn) {
        loginBtn.addEventListener("click", openLogin);
    }

    if (profileBtn) {
        profileBtn.addEventListener("click", openLogin);
    }

    closeBtn.addEventListener("click", closeLogin);

    loginModal.addEventListener("click", (e) => {

        if (e.target === loginModal) {
            closeLogin();
        }

    });

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {
            closeLogin();
        }

    });

    // ==========================================
    // BEJELENTKEZÉS ÉS REGISZTRÁCIÓ
    // ==========================================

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

                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

                message.style.color = "#4caf50";

                message.textContent =
                    "Sikeres regisztráció! Üdvözlünk!";

            } else {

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

    // ==========================================
    // BEJELENTKEZÉS FIGYELÉSE
    // ==========================================

    onAuthStateChanged(auth, (user) => {

        if (user) {

            if (loginBtn) {
                loginBtn.style.display = "none";
            }

            if (profileBtn) {
                profileBtn.style.display = "none";
            }

            if (userEmail) {

                userEmail.style.display = "inline-block";

                userEmail.textContent = user.email || "";

            }

            if (logoutBtn) {
                logoutBtn.style.display = "inline-block";
            }

        } else {

            if (loginBtn) {
                loginBtn.style.display = "inline-block";
            }

            if (profileBtn) {
                profileBtn.style.display = "flex";
            }

            if (userEmail) {

                userEmail.style.display = "none";

                userEmail.textContent = "";

            }

            if (logoutBtn) {
                logoutBtn.style.display = "none";
            }

        }

    });

    // ==========================================
    // KIJELENTKEZÉS
    // ==========================================

    if (logoutBtn) {

        logoutBtn.addEventListener("click", async () => {

            try {

                await signOut(auth);

                closeLogin();

            } catch (error) {

                console.error("Kijelentkezési hiba:", error);

                alert("Nem sikerült kijelentkezni!");

            }

        });

    }

});



// ==========================================
// RÉGI JÁTÉKLISTA MEGJELENÍTÉSE
// ==========================================

const lista = document.getElementById("jateklista");

if (lista && window.games && window.slugify) {

    lista.innerHTML = "";

    window.games.forEach(game => {

        const link = document.createElement("a");

        link.href = `game_view.html?name=${encodeURIComponent(
            window.slugify(game.name)
        )}`;

        link.className = "game";

        const wrapper = document.createElement("div");

        const kep = document.createElement("div");
        kep.className = "kep";

        if (game.image) {

            const img = document.createElement("img");

            img.src = game.image;
            img.alt = game.name;

            kep.appendChild(img);
        }

        const title = document.createElement("h1");
        title.textContent = game.name;

        const price = document.createElement("p");

        price.textContent = Number(game.price) > 0
            ? Number(game.price).toLocaleString("hu-HU") + " Ft"
            : "Free";

        wrapper.append(kep, title, price);

        link.appendChild(wrapper);

        lista.appendChild(link);

    });

}


