// Shared, no-login holiday planner using Firebase Firestore.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getFirestore, doc, onSnapshot, setDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD86h3LFy1VXHpR5CUphnKi7haB867sZ1I",
  authDomain: "kerala-family-escape-i.firebaseapp.com",
  projectId: "kerala-family-escape-i",
  storageBucket: "kerala-family-escape-i.firebasestorage.app",
  messagingSenderId: "508851982311",
  appId: "1:508851982311:web:d84ac025f67b96b9f3b742"
};

const LOCAL_KEY = "kerala_family_planner_no_login_v3";
const $ = id => document.getElementById(id);
const days = ["12 Dec","13 Dec","14 Dec","21 Dec","22 Dec","23 Dec","24 Dec","25 Dec","26 Dec","27 Dec","28 Dec"];

$("planner").innerHTML = days.map(day => {
  const key = "bhub-" + day.toLowerCase().replace(" ", "-");
  return `<article><b>${day} · Bhubaneswar</b><textarea data-plan="${key}" placeholder="Add family activities and plans..."></textarea></article>`;
}).join("");

function readSaved() {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || "{}"); }
  catch { return {}; }
}
function collect() {
  const data = {};
  document.querySelectorAll("[data-note]").forEach(el => data[el.dataset.note] = el.value);
  document.querySelectorAll("[data-plan]").forEach(el => data[el.dataset.plan] = el.value);
  ["kidsNotes", "adultsNotes", "familyNotes"].forEach(id => data[id] = $(id).value);
  return data;
}
function apply(data) {
  document.querySelectorAll("[data-note]").forEach(el => el.value = data[el.dataset.note] || "");
  document.querySelectorAll("[data-plan]").forEach(el => el.value = data[el.dataset.plan] || "");
  ["kidsNotes", "adultsNotes", "familyNotes"].forEach(id => $(id).value = data[id] || "");
}
let db, plannerRef, saveTimer, applyingRemote = false, cloudReady = false;
apply(readSaved());

function status(message) { $("syncStatus").textContent = message; }
function saveLocal(data) {
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(data)); } catch {}
}
async function saveCloud(data) {
  if (!cloudReady || applyingRemote) return;
  try {
    status("Syncing...");
    await setDoc(plannerRef, { data, updatedAt: new Date().toISOString() });
    $("saveMessage").textContent = "Saved and synced for everyone.";
    status("Synced across devices");
  } catch (error) {
    console.error(error);
    status("Cloud sync failed");
    $("saveMessage").textContent = "Could not sync. Check the Firestore setup and internet connection.";
  }
}
function save(showMessage = true) {
  const data = collect();
  saveLocal(data);
  status(cloudReady ? "Changes waiting to sync..." : "Connecting to cloud...");
  if (showMessage) $("saveMessage").textContent = "Saving your changes...";
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => saveCloud(data), 700);
}

document.addEventListener("input", event => {
  if (event.target.matches("textarea")) save(false);
});
$("saveNotes").addEventListener("click", () => save(true));

try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  plannerRef = doc(db, "holidayPlanner", "shared");
  onSnapshot(plannerRef, async snapshot => {
    if (snapshot.exists()) {
      const remote = snapshot.data().data || {};
      applyingRemote = true;
      apply(remote);
      saveLocal(remote);
      applyingRemote = false;
      cloudReady = true;
      status("Synced across devices");
      $("saveMessage").textContent = "Latest shared changes loaded.";
    } else {
      cloudReady = true;
      status("Setting up shared planner...");
      await saveCloud(collect());
    }
  }, error => {
    console.error(error);
    cloudReady = false;
    status("Cloud connection error");
    $("saveMessage").textContent = "Firestore connection failed. Check that Firestore is enabled and its rules are published.";
  });
} catch (error) {
  console.error(error);
  status("Firebase setup error");
  $("saveMessage").textContent = "Could not connect to Firebase. Check the Firebase configuration.";
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
