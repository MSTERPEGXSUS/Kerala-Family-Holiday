// Replace this with your exact Cloudflare Worker URL (no trailing slash).
const API_BASE = "https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev";
const TOKEN_KEY = "kerala_family_session";
const LOCAL_KEY = "kerala_family_data_v1";
const $ = id => document.getElementById(id);
const loginScreen=$("loginScreen"), app=$("app"), loginMessage=$("loginMessage");
function showApp(){loginScreen.classList.add("hidden");app.classList.remove("hidden")}
function showLogin(msg=""){app.classList.add("hidden");loginScreen.classList.remove("hidden");loginMessage.textContent=msg}
function local(){try{return JSON.parse(localStorage.getItem(LOCAL_KEY)||"{}")}catch{return {}}}
function collect(){const d=local();document.querySelectorAll("[data-note]").forEach(x=>d[x.dataset.note]=x.value);document.querySelectorAll("[data-plan]").forEach(x=>d[x.dataset.plan]=x.value);d.familyNotes=$("familyNotes").value;d.updatedAt=new Date().toISOString();return d}
function apply(d){document.querySelectorAll("[data-note]").forEach(x=>x.value=d[x.dataset.note]||"");document.querySelectorAll("[data-plan]").forEach(x=>x.value=d[x.dataset.plan]||"");$("familyNotes").value=d.familyNotes||"";localStorage.setItem(LOCAL_KEY,JSON.stringify(d))}
const days=["12 Dec","13 Dec","14 Dec","21 Dec","22 Dec","23 Dec","24 Dec","25 Dec","26 Dec","27 Dec","28 Dec"];
$("planner").innerHTML=days.map(day=>{const key="bhub-"+day.toLowerCase().replace(" ","-");return `<article><b>${day} · Bhubaneswar</b><textarea data-plan="${key}" placeholder="Add family activities and plans..."></textarea></article>`}).join("");
apply(local());
async function api(path,opts={}){if(API_BASE.includes("YOUR-WORKER-NAME"))throw Error("Cloudflare Worker URL has not been added to app.js.");const headers={"Content-Type":"application/json",...(opts.headers||{})};const t=sessionStorage.getItem(TOKEN_KEY);if(t)headers.Authorization="Bearer "+t;const r=await fetch(API_BASE+path,{...opts,headers});const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.error||"Request failed");return j}
async function sync(){try{const r=await api("/api/notes");if(r.data)apply(r.data);$("syncStatus").textContent="Cloud sync connected";$("saveMessage").textContent="Family planner synced across devices."}catch(e){$("syncStatus").textContent="Cloud sync unavailable";$("saveMessage").textContent=e.message+" Local copy remains on this device."}}
$("loginForm").addEventListener("submit",async e=>{e.preventDefault();loginMessage.textContent="Checking PIN…";try{const r=await api("/api/login",{method:"POST",body:JSON.stringify({name:"Kerala Family",pin:$("familyPin").value})});sessionStorage.setItem(TOKEN_KEY,r.token);$("familyPin").value="";showApp();await sync()}catch(err){loginMessage.textContent=err.message}});
$("saveNotes").addEventListener("click",async()=>{const d=collect();localStorage.setItem(LOCAL_KEY,JSON.stringify(d));$("saveMessage").textContent="Saving…";try{await api("/api/notes",{method:"PUT",body:JSON.stringify({data:d})});$("syncStatus").textContent="Cloud sync connected";$("saveMessage").textContent="Saved and synced for the family."}catch(e){$("syncStatus").textContent="Saved on this device";$("saveMessage").textContent=e.message+" Local copy saved."}});
$("logoutButton").addEventListener("click",()=>{sessionStorage.removeItem(TOKEN_KEY);showLogin()});
document.addEventListener("input",e=>{if(e.target.matches("[data-note],[data-plan],#familyNotes"))localStorage.setItem(LOCAL_KEY,JSON.stringify(collect()))});
if(sessionStorage.getItem(TOKEN_KEY)){showApp();sync()}else showLogin();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
