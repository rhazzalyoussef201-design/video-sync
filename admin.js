import { db } from "./firebase.js";
import {
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const ref = doc(db, "video", "state");

// 🔐 mot de passe simple (tu peux changer)
const PASSWORD = "1234";

const loginBtn = document.getElementById("loginBtn");
const passwordInput = document.getElementById("password");
const error = document.getElementById("error");

const loginBox = document.getElementById("loginBox");
const panel = document.getElementById("panel");
const status = document.getElementById("status");

/*
🔐 LOGIN
*/
loginBtn.addEventListener("click", () => {

  if (passwordInput.value === PASSWORD) {
    loginBox.style.display = "none";
    panel.style.display = "block";
  } else {
    error.innerText = "❌ Mauvais mot de passe";
  }

});

/*
⌨️ CONTRÔLE GLOBAL
*/
document.addEventListener("keydown", async (e) => {

  if (panel.style.display === "none") return;

  if (e.code === "Space") {

    const snap = await getDoc(ref);
    const data = snap.data();

    if (!data) return;

    const newState = !data.playing;

    await setDoc(ref, {
      playing: newState,
      time: data.time,
      updatedAt: Date.now()
    }, { merge: true });

    status.innerText = newState ? "▶ Lecture" : "⏸ Pause";
  }

});