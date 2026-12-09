
import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";

import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    doc,
    setDoc,
    addDoc,
    deleteDoc,
    getDoc,
    getDocs,
    serverTimestamp,
    onSnapshot,
    query,
    orderBy,
    limit
} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";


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
// ADMIN UID
// ==========================================

const ADMIN_UID = "it9jGJLPI2W0vdWA1RqMH3K0PC23";


// ==========================================
// FIREBASE INDÍTÁSA
// ==========================================

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


// ==========================================
// HTML ELEMEK
// ==========================================

const userChat = document.getElementById("userChat");
const adminPanel = document.getElementById("adminPanel");

const userMessages = document.getElementById("userMessages");
const adminMessages = document.getElementById("adminMessages");

const userMessageForm = document.getElementById("userMessageForm");
const adminMessageForm = document.getElementById("adminMessageForm");

const userMessageInput = document.getElementById("userMessageInput");
const adminMessageInput = document.getElementById("adminMessageInput");

const userSendBtn = document.getElementById("userSendBtn");
const adminSendBtn = document.getElementById("adminSendBtn");

const conversationList = document.getElementById("conversationList");

const selectedUser = document.getElementById("selectedUser");
const selectedEmail = document.getElementById("selectedEmail");

const chatStatus = document.getElementById("chatStatus");
const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");


// ==========================================
// VÁLTOZÓK
// ==========================================

let currentUser = null;
let selectedConversation = null;

let unsubscribeMessages = null;
let unsubscribeConversations = null;

let conversations = [];


// ==========================================
// IDŐ FORMÁZÁSA
// ==========================================

function formatTime(timestamp) {

    if (!timestamp) return "Most";

    const date = timestamp.toDate();

    return date.toLocaleString("hu-HU", {
        hour: "2-digit",
        minute: "2-digit",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });

}


// ==========================================
// ÜZENETEK MEGJELENÍTÉSE
// ==========================================

function renderMessages(container, messages, ownUid, conversationUid) {

    container.innerHTML = "";

    if (messages.length === 0) {

        const welcome = document.createElement("div");
        welcome.className = "welcome-message";
        welcome.textContent = "Még nincs üzenet. Írj nekünk bátran!";

        container.appendChild(welcome);
        return;
    }

    messages.forEach((msg) => {

        const isOwn = msg.senderUid === ownUid;
        const isAdmin = currentUser?.uid === ADMIN_UID;

        const messageDiv = document.createElement("div");

        messageDiv.className = isOwn
            ? "message own"
            : "message other";


        // FELADÓ NEVE

        const name = document.createElement("span");
        name.className = "message-name";

        name.textContent = isOwn
            ? (msg.role === "admin" ? "ADMIN" : "TE")
            : (msg.role === "admin" ? "ADMIN" : "FELHASZNÁLÓ");


        // ÜZENET SZÖVEGE

        const bubble = document.createElement("div");
        bubble.className = "message-bubble";
        bubble.textContent = msg.text || "";


        // IDŐPONT

        const time = document.createElement("span");
        time.className = "message-time";
        time.textContent = formatTime(msg.createdAt);

        messageDiv.append(name, bubble, time);


        // TÖRLÉS GOMB

        if (isOwn || isAdmin) {

            const deleteBtn = document.createElement("button");

            deleteBtn.type = "button";
            deleteBtn.className = "delete-message-btn";
            deleteBtn.textContent = "TÖRLÉS";
            deleteBtn.title = "Üzenet törlése";

            deleteBtn.addEventListener("click", async () => {

                const confirmed = confirm(
                    "Biztosan törölni szeretnéd ezt az üzenetet?"
                );

                if (!confirmed) return;

                deleteBtn.disabled = true;

                try {

                    await deleteMessage(conversationUid, msg.id);

                    chatStatus.textContent =
                        "Az üzenet sikeresen törölve!";

                } catch (error) {

                    console.error("Üzenettörlési hiba:", error);

                    chatStatus.textContent =
                        "Nem sikerült törölni az üzenetet!";

                    deleteBtn.disabled = false;
                }

            });

            messageDiv.appendChild(deleteBtn);

        }

        container.appendChild(messageDiv);

    });

    container.scrollTop = container.scrollHeight;

}


// ==========================================
// ÜZENET TÖRLÉSE
// ==========================================

async function deleteMessage(conversationUid, messageId) {

    if (!currentUser) {
        throw new Error("Nincs bejelentkezett felhasználó!");
    }

    const isAdmin = currentUser.uid === ADMIN_UID;

    const messageRef = doc(
        db,
        "conversations",
        conversationUid,
        "messages",
        messageId
    );


    // ÜZENET LEKÉRÉSE

    const messageSnapshot = await getDoc(messageRef);

    if (!messageSnapshot.exists()) {
        throw new Error("Az üzenet már nem létezik!");
    }

    const messageData = messageSnapshot.data();


    // JOGOSULTSÁG ELLENŐRZÉSE

    if (!isAdmin && messageData.senderUid !== currentUser.uid) {
        throw new Error("Nincs jogosultságod az üzenet törléséhez!");
    }


    // ÜZENET TÖRLÉSE

    await deleteDoc(messageRef);


    // UTOLSÓ ÜZENET LEKÉRÉSE

    const messagesRef = collection(
        db,
        "conversations",
        conversationUid,
        "messages"
    );

    const latestQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"),
        limit(1)
    );

    const latestSnapshot = await getDocs(latestQuery);

    let lastMessage = "";

    if (!latestSnapshot.empty) {
        lastMessage = latestSnapshot.docs[0].data().text || "";
    }


    // BESZÉLGETÉS FRISSÍTÉSE

    const conversationRef = doc(
        db,
        "conversations",
        conversationUid
    );

    await setDoc(conversationRef, {
        lastMessage: lastMessage,
        updatedAt: serverTimestamp()
    }, {
        merge: true
    });

}


// ==========================================
// ÜZENETEK FIGYELÉSE
// ==========================================

function listenToMessages(uid, container, ownUid) {

    if (unsubscribeMessages) {
        unsubscribeMessages();
        unsubscribeMessages = null;
    }

    const messagesRef = collection(
        db,
        "conversations",
        uid,
        "messages"
    );

    const messagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc")
    );

    unsubscribeMessages = onSnapshot(
        messagesQuery,

        (snapshot) => {

            const messages = snapshot.docs.map(item => ({
                id: item.id,
                ...item.data()
            }));

            renderMessages(
                container,
                messages,
                ownUid,
                uid
            );

        },

        (error) => {

            console.error("Üzenetfigyelési hiba:", error);

            chatStatus.textContent =
                "Nem sikerült betölteni az üzeneteket.";

        }
    );

}


// ==========================================
// BESZÉLGETÉS LÉTREHOZÁSA
// ==========================================

async function ensureConversation() {

    const conversationRef = doc(
        db,
        "conversations",
        currentUser.uid
    );

    await setDoc(conversationRef, {
        uid: currentUser.uid,
        email: currentUser.email || "",
        lastMessage: "",
        updatedAt: serverTimestamp()
    }, {
        merge: true
    });

}


// ==========================================
// FELHASZNÁLÓI ÜZENETKÜLDÉS
// ==========================================

userMessageForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const text = userMessageInput.value.trim();

    if (!text || !currentUser) return;

    userSendBtn.disabled = true;

    try {

        await ensureConversation();

        const conversationRef = doc(
            db,
            "conversations",
            currentUser.uid
        );

        const messagesRef = collection(
            conversationRef,
            "messages"
        );

        await addDoc(messagesRef, {
            text: text,
            senderUid: currentUser.uid,
            senderEmail: currentUser.email || "",
            role: "user",
            createdAt: serverTimestamp()
        });

        await setDoc(conversationRef, {
            lastMessage: text,
            updatedAt: serverTimestamp()
        }, {
            merge: true
        });

        userMessageInput.value = "";
        chatStatus.textContent = "";

    } catch (error) {

        console.error("Üzenetküldési hiba:", error);

        chatStatus.textContent =
            "Nem sikerült elküldeni az üzenetet!";

    } finally {

        userSendBtn.disabled = false;

    }

});


// ==========================================
// ADMIN ÜZENETKÜLDÉS
// ==========================================

adminMessageForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const text = adminMessageInput.value.trim();

    if (!text || !selectedConversation || !currentUser) return;

    if (currentUser.uid !== ADMIN_UID) return;

    adminSendBtn.disabled = true;

    try {

        const conversationRef = doc(
            db,
            "conversations",
            selectedConversation
        );

        const messagesRef = collection(
            conversationRef,
            "messages"
        );

        await addDoc(messagesRef, {
            text: text,
            senderUid: currentUser.uid,
            senderEmail: currentUser.email || "",
            role: "admin",
            createdAt: serverTimestamp()
        });

        await setDoc(conversationRef, {
            lastMessage: text,
            updatedAt: serverTimestamp()
        }, {
            merge: true
        });

        adminMessageInput.value = "";
        chatStatus.textContent = "";

    } catch (error) {

        console.error("Admin üzenetküldési hiba:", error);

        chatStatus.textContent =
            "Nem sikerült elküldeni az admin választ!";

    } finally {

        adminSendBtn.disabled = false;

    }

});


// ==========================================
// BESZÉLGETÉSEK FIGYELÉSE
// ==========================================

function listenToConversations() {

    if (unsubscribeConversations) {
        unsubscribeConversations();
    }

    const conversationsRef = collection(
        db,
        "conversations"
    );

    const conversationsQuery = query(
        conversationsRef,
        orderBy("updatedAt", "desc")
    );

    unsubscribeConversations = onSnapshot(
        conversationsQuery,

        (snapshot) => {

            conversations = snapshot.docs.map(item => ({
                id: item.id,
                ...item.data()
            }));

            renderConversationList();

        },

        (error) => {

            console.error("Admin lista hiba:", error);

            chatStatus.textContent =
                "Nem sikerült betölteni a beszélgetéseket.";

        }
    );

}


// ==========================================
// ADMIN BESZÉLGETÉSEK MEGJELENÍTÉSE
// ==========================================

function renderConversationList() {

    conversationList.innerHTML = "";

    if (conversations.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-text";
        empty.textContent = "Még nincs beérkező üzenet.";

        conversationList.appendChild(empty);

        return;
    }

    conversations.forEach((conversation) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "conversation-item";

        if (selectedConversation === conversation.id) {
            button.classList.add("selected");
        }

        const name = document.createElement("strong");

        name.textContent =
            conversation.email || conversation.uid;

        const preview = document.createElement("p");

        preview.textContent =
            conversation.lastMessage || "Új beszélgetés";

        button.append(name, preview);

        button.addEventListener("click", () => {
            openConversation(conversation);
        });

        conversationList.appendChild(button);

    });

}


// ==========================================
// BESZÉLGETÉS MEGNYITÁSA ADMINNAK
// ==========================================

function openConversation(conversation) {

    selectedConversation = conversation.id;

    selectedUser.textContent =
        conversation.email || "Felhasználó";

    selectedEmail.textContent =
        "Felhasználói azonosító: " + conversation.uid;

    adminMessageInput.disabled = false;
    adminSendBtn.disabled = false;

    chatStatus.textContent = "";

    renderConversationList();

    listenToMessages(
        conversation.id,
        adminMessages,
        currentUser.uid
    );

}


// ==========================================
// KIJELENTKEZÉS
// ==========================================

logoutBtn.addEventListener("click", async () => {

    try {

        await signOut(auth);

        window.location.href = "support.html";

    } catch (error) {

        console.error("Kijelentkezési hiba:", error);

        chatStatus.textContent =
            "Nem sikerült kijelentkezni!";

    }

});


// ==========================================
// BEJELENTKEZÉS FIGYELÉSE
// ==========================================

onAuthStateChanged(auth, async (user) => {

    if (unsubscribeMessages) {
        unsubscribeMessages();
        unsubscribeMessages = null;
    }

    if (unsubscribeConversations) {
        unsubscribeConversations();
        unsubscribeConversations = null;
    }

    currentUser = user;
    selectedConversation = null;

    if (!user) {

        window.location.href = "support.html";
        return;

    }

    userEmail.textContent = user.email || "";

    chatStatus.textContent = "";

    if (user.uid === ADMIN_UID) {

        // ADMIN FELÜLET

        userChat.hidden = true;
        adminPanel.hidden = false;

        adminMessageInput.disabled = true;
        adminSendBtn.disabled = true;

        listenToConversations();

    } else {

        // FELHASZNÁLÓI FELÜLET

        adminPanel.hidden = true;
        userChat.hidden = false;

        try {

            await ensureConversation();

            listenToMessages(
                user.uid,
                userMessages,
                user.uid
            );

        } catch (error) {

            console.error("Chat indítási hiba:", error);

            chatStatus.textContent =
                "Nem sikerült elindítani a chatet.";

        }

    }

});
