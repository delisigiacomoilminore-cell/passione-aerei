// Passione aerei — logica sito
const INIZIO = new Date(2026, 11, 31); // 31 dicembre 2026: Tu-144
const MS_GIORNO = 86400000;

function oggiLocale(){
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function aereoDelGiorno(data = oggiLocale()){
  // Eccezione Natale: slitta di Babbo Natale
  if (data.getDate() === 25 && data.getMonth() === 11){
    return {name:"Slitta di Babbo Natale", display:"SLITTA", cat:"speciale", category:"Aereo del giorno speciale",
      first:"tradizione NORAD dal 1955", speed:"il giro del mondo in una notte", units:"1, inconfondibile",
      special:"trainata dalle renne", sub:"Il 25 dicembre l'aereo del giorno è speciale.",
      report:"Oggi l'aereo del giorno è la slitta di Babbo Natale.\nOgni Vigilia il NORAD la traccia in volo intorno al mondo: una tradizione nata nel 1955 da un numero di telefono sbagliato.\nDomani torna l'aereo normale della banca."};
  }
  const giorni = Math.floor((data - INIZIO) / MS_GIORNO);
  const indice = ((giorni % BANCA.length) + BANCA.length) % BANCA.length;
  return BANCA[indice];
}

const aereo = aereoDelGiorno();
const oggi = oggiLocale();
const fmtData = new Intl.DateTimeFormat("it-IT",{day:"numeric",month:"long",year:"numeric"});

document.getElementById("hugeName").textContent = aereo.display;
// Solo per il layout telefono (media query mobile): lunghezza del nome enorme
// e altezza reale del banner WhatsApp, cosi nav/countdown/archivio non si sovrappongono.
document.documentElement.style.setProperty("--chars", aereo.display.length);
const bannerEl = document.querySelector(".banner");
const misuraBanner = () => {
  if (bannerEl.classList.contains("gone")) return;
  document.documentElement.style.setProperty("--banner-h", bannerEl.offsetHeight + "px");
};
misuraBanner();
addEventListener("resize", misuraBanner);
document.getElementById("schedaKicker").textContent =
  "SCHEDA TECNICA · " + fmtData.format(oggi).toUpperCase();
document.getElementById("schedaTitle").textContent = aereo.name.toUpperCase();
document.getElementById("schedaSub").textContent = aereo.sub;
document.getElementById("factFirst").textContent = aereo.first;
document.getElementById("factSpeed").textContent = aereo.speed;
document.getElementById("factUnits").textContent = aereo.units;
document.getElementById("factSpecial").textContent = aereo.special;
document.getElementById("report").textContent = aereo.report;
document.title = "Passione aerei — " + aereo.name;

// Foto generata del giorno: images/<slug>.svg (JPEG incorporato, caricato dal browser come immagine)
// Handler PRIMA del src (niente race con la cache) + cache-busting: mai la versione vecchia.
const ASSET_V = "20270102-0135";
const photo = document.getElementById("aircraftPhoto");
let photoRetry = false;
photo.onload = () => { photo.alt = aereo.name + " visto da davanti, luce del ruotino anteriore accesa"; };
photo.onerror = () => {
  if (!photoRetry) { photoRetry = true; photo.src = "images/" + slugify(aereo.name) + ".svg?retry=" + Date.now(); }
};
photo.src = "images/" + slugify(aereo.name) + ".svg?v=" + ASSET_V;
// Luci sulle punte delle ali (verde a sinistra schermo, rossa a destra: vista frontale).
// Posizioni percentuali nel wrap, misurate sulle foto gia pronte; default per gli altri aerei.
const LUCI_ALI = {
  "tupolev-tu-144":[8,63,92,63],
  "airbus-a220-100":[5.8,53.5,93.7,53.5],
  "f-35a-lightning-ii":[15,51,84.6,51],
  "boeing-747-400f":[3.2,57,96.5,57],
  "b-1b-lancer":[1.7,67.8,98.3,68.3],
  "c-130-hercules":[1.8,48.8,98.2,48.8],
  "uh-60-black-hawk":[38.4,48.6,61.5,47.7]
};
const [wlx,wly,wrx,wry] = LUCI_ALI[slugify(aereo.name)] || [7,58,93,58];
const wrapLuci = document.getElementById("aircraftWrap");
wrapLuci.style.setProperty("--wlx", wlx + "%");
wrapLuci.style.setProperty("--wly", wly + "%");
wrapLuci.style.setProperty("--wrx", wrx + "%");
wrapLuci.style.setProperty("--wry", wry + "%");

// Countdown Capodanno: solo il 31 dicembre
const cd = document.getElementById("countdown");
if (oggi.getDate() === 31 && oggi.getMonth() === 11){
  cd.hidden = false;
  const el = document.getElementById("countdownTime");
  const tick = () => {
    const mezzanotte = new Date(oggi.getFullYear()+1, 0, 1);
    let s = Math.max(0, Math.floor((mezzanotte - new Date())/1000));
    const h = String(Math.floor(s/3600)).padStart(2,"0");
    const m = String(Math.floor(s%3600/60)).padStart(2,"0");
    const sec = String(s%60).padStart(2,"0");
    el.textContent = `${h}:${m}:${sec}`;
  };
  tick(); setInterval(tick, 1000);
}


// Banner giallo: quando l'aereo decolla e si va a leggere, si polverizza e
// viene risucchiato nel link "Canale WhatsApp" della nav, liberando spazio.
// Tornando in cima ricompare. prefers-reduced-motion: sparizione semplice.
const navWa = document.querySelector(".nav-wa");
const motionOk = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let bannerGone = false, dusting = false;
function setBannerSpace(gone){
  document.documentElement.style.setProperty("--banner-h", gone ? "0px" : bannerEl.offsetHeight + "px");
}
function dustBanner(){
  if (bannerGone || dusting) return;
  bannerGone = true; dusting = true;
  const from = bannerEl.getBoundingClientRect();
  const to = navWa.getBoundingClientRect();
  const tx = to.left + to.width/2, ty = to.top + to.height/2 - from.height; // la nav sale dove stava il banner
  bannerEl.classList.add("dusting");
  setBannerSpace(true);
  if (!motionOk){
    bannerEl.classList.add("gone"); bannerEl.classList.remove("dusting"); dusting = false; return;
  }
  const cv = document.createElement("canvas");
  cv.id = "dustCanvas"; cv.width = innerWidth; cv.height = innerHeight;
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  const N = Math.min(420, Math.floor(from.width * from.height / 260));
  const parts = Array.from({length:N}, () => ({
    x: from.left + Math.random()*from.width,
    y: from.top + Math.random()*from.height,
    r: .8 + Math.random()*2.4,
    delay: Math.random()*.35,
    swirl: (Math.random()-.5) * 160,
    dark: Math.random() < .22
  }));
  const t0 = performance.now(), DUR = 950;
  (function frame(now){
    const t = (now - t0) / DUR;
    ctx.clearRect(0,0,cv.width,cv.height);
    for (const pt of parts){
      const lt = clamp01((t - pt.delay) / (1 - pt.delay));
      if (lt <= 0) continue;
      const e = lt*lt*(3-2*lt); // smoothstep: accelera verso il bottone
      const bend = Math.sin(lt*Math.PI) * pt.swirl;
      const x = pt.x + (tx-pt.x)*e + bend*(1-lt);
      const y = pt.y + (ty-pt.y)*e - Math.sin(lt*Math.PI)*26;
      ctx.globalAlpha = (1-lt) * .95;
      ctx.fillStyle = pt.dark ? "#111" : "#FFD21F";
      ctx.beginPath(); ctx.arc(x,y,pt.r*(1-lt*.7),0,7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (t < 1) requestAnimationFrame(frame);
    else {
      cv.remove();
      bannerEl.classList.add("gone"); bannerEl.classList.remove("dusting");
      navWa.classList.add("sucked");
      setTimeout(() => navWa.classList.remove("sucked"), 320);
      dusting = false;
    }
  })(t0);
}
function restoreBanner(){
  if (!bannerGone || dusting) return;
  bannerGone = false;
  bannerEl.classList.add("dusting");
  bannerEl.classList.remove("gone");
  void bannerEl.offsetHeight; // reflow: parte da invisibile
  requestAnimationFrame(() => {
    bannerEl.classList.remove("dusting");
    setBannerSpace(false);
  });
}

// Animazione decollo allo scroll
const scene = document.querySelector(".scroll-scene");
const wrap = document.getElementById("aircraftWrap");
const huge = document.getElementById("hugeName");
const scheda = document.getElementById("scheda");
const hint = document.getElementById("scrollHint");
const clamp01 = v => Math.min(1, Math.max(0, v));
function onScroll(){
  const rect = scene.getBoundingClientRect();
  const totale = scene.offsetHeight - innerHeight;
  const p = clamp01(-rect.top / Math.max(1, totale));
  // fase 1 (0-.55): decollo; fase 2 (.45-1): scheda
  const decollo = clamp01(p / 0.55);
  const y = -decollo * innerHeight * 0.95;
  const scala = 1 - decollo * 0.35;
  const rot = -decollo * 4;
  wrap.style.transform = `translate(-50%, calc(-50% + ${y}px)) scale(${scala}) rotate(${rot}deg)`;
  wrap.style.opacity = String(1 - clamp01((decollo - 0.75) / 0.25));
  huge.style.opacity = String(1 - clamp01(p / 0.35));
  hint.style.opacity = String(1 - clamp01(p / 0.12));
  const sp = clamp01((p - 0.45) / 0.4);
  scheda.style.opacity = String(sp);
  scheda.style.transform = `translate(-50%, calc(-50% + ${(1-sp)*60}vh))`;
  scheda.style.pointerEvents = sp > 0.6 ? "auto" : "none";
  // Banner: polverizza quando il decollo e' avviato, ricompare tornando in cima
  if (!window.__archiveOpen){
    if (p > 0.22) dustBanner();
    else if (p < 0.07) restoreBanner();
  }
}
addEventListener("scroll", onScroll, {passive:true});
addEventListener("resize", onScroll);
onScroll();

// Archivio contenuti
const homeView = document.getElementById("homeView");
const archiveView = document.getElementById("archiveView");
const grid = document.getElementById("archiveGrid");
const dialog = document.getElementById("postDialog");
const CAT_LABEL = {aereo:"Aereo del giorno", emergenza:"Emergenza in volo", curiosita:"Curiosità"};

function renderArchive(filtro = "tutti"){
  grid.innerHTML = "";
  const posts = [...ARCHIVIO]
    .filter(p => filtro === "tutti" || p.tipo === filtro)
    .sort((a,b) => b.data.localeCompare(a.data));
  for (const p of posts){
    const card = document.createElement("button");
    card.className = "card";
    card.innerHTML = `${p.img ? `<img class="card-img" src="${p.img}?v=${ASSET_V}" onerror="this.remove()" alt="" loading="lazy">` : `<span class="emoji">${p.emoji}</span>`}
      <span class="cat">${CAT_LABEL[p.tipo]}</span>
      <h3></h3><p></p>
      <time>${fmtData.format(new Date(p.data + "T12:00:00"))}</time>`;
    card.querySelector("h3").textContent = p.titolo;
    card.querySelector("p").textContent = p.testo.slice(0, 130) + (p.testo.length > 130 ? "…" : "");
    card.onclick = () => {
      document.getElementById("postKicker").textContent =
        (CAT_LABEL[p.tipo] + " · " + fmtData.format(new Date(p.data + "T12:00:00"))).toUpperCase();
      document.getElementById("postTitle").textContent = p.titolo;
      document.getElementById("postBody").textContent = p.testo;
      document.getElementById("postCredit").textContent = p.credito || "";
      const pi = document.getElementById("postImg"); pi.src = p.img ? p.img + "?v=" + ASSET_V : ""; pi.hidden = !p.img;
      dialog.showModal();
    };
    grid.appendChild(card);
  }
}
function openArchive(){
  homeView.hidden = true; archiveView.hidden = false; window.__archiveOpen = true;
  dustBanner();
  renderArchive(document.querySelector(".filters .active").dataset.filter);
  scrollTo(0,0);
}
document.querySelectorAll("[data-open-archive]").forEach(b =>
  b.addEventListener("click", e => { e.preventDefault(); openArchive(); }));
document.getElementById("backHome").onclick = () => {
  archiveView.hidden = true; homeView.hidden = false; window.__archiveOpen = false;
  scrollTo(0,0); restoreBanner(); onScroll();
};
document.querySelectorAll(".filters button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".filters button").forEach(x => x.classList.remove("active"));
  b.classList.add("active"); renderArchive(b.dataset.filter);
});
document.getElementById("dialogClose").onclick = () => dialog.close();
