// No-login holiday planner. Notes are saved in this browser on this device.
const LOCAL_KEY = "kerala_family_planner_no_login_v2";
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
  data.updatedAt = new Date().toISOString();
  return data;
}
function apply(data) {
  document.querySelectorAll("[data-note]").forEach(el => el.value = data[el.dataset.note] || "");
  document.querySelectorAll("[data-plan]").forEach(el => el.value = data[el.dataset.plan] || "");
  ["kidsNotes", "adultsNotes", "familyNotes"].forEach(id => $(id).value = data[id] || "");
}
apply(readSaved());
function save(showMessage = true) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(collect()));
    $("syncStatus").textContent = "Saved on this device";
    if (showMessage) $("saveMessage").textContent = "Your notes have been saved in this browser.";
  } catch {
    $("saveMessage").textContent = "Could not save. Your browser storage may be full or disabled.";
  }
}
document.addEventListener("input", event => {
  if (event.target.matches("textarea")) save(false);
});
$("saveNotes").addEventListener("click", () => save(true));
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
