let currentLang = "te";
let filterMode = "all"; // "all" | "very-important"
let sortAsc = true; // true = 1980 -> 2026
let requestFilter = "all";
const REQUESTS_STORAGE_KEY = "viswasri_booking_requests_v1";

const FORM_LABELS = {
 te: {
 bookBtn: "కార్యక్రమ వివరాలు పంపండి & సంప్రదించండి",
 namePh: "మీ పేరు *",
 phonePh: "ఫోన్ / వాట్సాప్ నంబర్ *",
 pinPh: "పిన్‌కోడ్ (అడ్రస్ ఆటో-ఫిల్ అవుతుంది) *",
 addrPh: "కార్యక్రమ స్థలం (గ్రామం / ఊరు, జిల్లా, రాష్ట్రం) *",
 customKathaPh: "ఇతర / సాంస్కృతిక శాఖ కథ అయితే ఇక్కడ రాయండి",
 trackerHeading: "బుకింగ్ అభ్యర్థనల ట్రాకర్",
 trackerSub: "అభ్యర్థనలను Seen, Replied లేదా Pending గా మార్చండి."
 },
 hi: {
 bookBtn: "बुकिंग विवरण भेजें और संपर्क करें",
 namePh: "आपका नाम *",
 phonePh: "फ़ोन / व्हाट्सएप नंबर *",
 pinPh: "पिनकोड (पता स्वतः भरेगा) *",
 addrPh: "कार्यक्रम पता (गाँव / शहर, जिला, राज्य) *",
 customKathaPh: "अन्य / सांस्कृतिक विभाग की कथा हो तो यहाँ लिखें",
 trackerHeading: "बुकिंग अनुरोध ट्रैकर",
 trackerSub: "अनुरोधों को Seen, Replied या Pending के रूप में चिह्नित करें।"
 },
 en: {
 bookBtn: "Send Booking Details & Unlock Contact",
 namePh: "Your Name *",
 phonePh: "Phone / WhatsApp Number *",
 pinPh: "Pincode (Auto-fills Address) *",
 addrPh: "Program Address (Village / Town, District, State) *",
 customKathaPh: "If Other / Cultural Dept. Story, specify story",
 trackerHeading: "Requests Tracker",
 trackerSub: "Mark requests as Seen, Replied, or Pending."
 }
};

function renderAll() {
 if (typeof PORTAL_DATA === "undefined") return;
 const t = PORTAL_DATA.ui[currentLang] || PORTAL_DATA.ui.en;
 document.documentElement.lang = currentLang;

 const setText = (id, val) => {
 const el = document.getElementById(id);
 if (el && val !== undefined) el.textContent = val;
 };

 setText("site-title", t.siteTitle);
 const subEl = document.getElementById("site-subtitle"); if (subEl) subEl.innerHTML = t.subtitle;
 const baseEl = document.getElementById("site-base"); if (baseEl) baseEl.innerHTML = t.baseLoc;

 setText("nav-artists", t.navArtists);
 setText("nav-repertoire", t.navRepertoire);
 setText("nav-timeline", t.navTimeline);
 setText("nav-booking", t.navBooking);
 setText("nav-outreach", t.navOutreach);

 setText("heading-artists", t.navArtists);
 setText("heading-repertoire", t.navRepertoire);
 setText("heading-timeline", t.navTimeline);
 setText("heading-booking", t.bookHeading);
 setText("booking-note", t.bookNote);
 setText("heading-qr", t.qrHeading);
 setText("qr-sub", t.qrSub);

 setText("btn-filter-all", t.filterAll);
 setText("btn-filter-vip", t.filterVeryImp);
 setText("btn-sort-toggle", sortAsc ? t.sortOldest : t.sortNewest);
 setText("top-book-btn", t.bookTopBtn);
 setText("hero-book-btn", t.bookTopBtn);
 setText("nav-book-top", t.bookTopBtn);

 const ytEl = document.getElementById("yt-link");
 const igEl = document.getElementById("ig-link");
 if (ytEl) ytEl.href = PORTAL_DATA.youtubeUrl;
 if (igEl) igEl.href = PORTAL_DATA.instagramUrl;

 const fl = FORM_LABELS[currentLang] || FORM_LABELS.en;
 setText("submit-booking-btn", fl.bookBtn);
 setText("tracker-heading", fl.trackerHeading);
 setText("tracker-sub", fl.trackerSub);

 const nameEl = document.getElementById("caller-name");
 const phoneEl = document.getElementById("caller-phone");
 const pinEl = document.getElementById("event-pincode");
 const addrEl = document.getElementById("event-address");
 const customEl = document.getElementById("custom-katha");
 if (nameEl) nameEl.placeholder = fl.namePh;
 if (phoneEl) phoneEl.placeholder = fl.phonePh;
 if (pinEl) pinEl.placeholder = fl.pinPh;
 if (addrEl) addrEl.placeholder = fl.addrPh;
 if (customEl) customEl.placeholder = fl.customKathaPh;

 // Credentials
 const credEl = document.getElementById("credentials-list");
 if (credEl) {
 credEl.innerHTML = "";
 (PORTAL_DATA.credentials || []).forEach(c => {
 const div = document.createElement("div");
 div.className = "cred-badge";
 div.innerHTML = "✦ " + (c[currentLang] || c.en);
 credEl.appendChild(div);
 });
 }

 // Artists
 const artEl = document.getElementById("artists-list");
 if (artEl) {
 artEl.innerHTML = "";
 (PORTAL_DATA.artists || []).forEach(a => {
 const div = document.createElement("div");
 div.className = "card";
 div.innerHTML = `<h3>${a.name[currentLang] || a.name.en}</h3><p class="muted"><strong>${a.role[currentLang] || a.role.en}</strong></p><p>${a.bio[currentLang] || a.bio.en}</p>`;
 artEl.appendChild(div);
 });
 }

 // Repertoire
 const repEl = document.getElementById("repertoire-list");
 if (repEl) {
 repEl.innerHTML = "";
 (PORTAL_DATA.repertoire || []).forEach(r => {
 const div = document.createElement("div");
 div.className = "card";
 div.innerHTML = `<h3>${r.title[currentLang] || r.title.en}</h3><p class="muted">${r.fit[currentLang] || r.fit.en}</p>`;
 repEl.appendChild(div);
 });
 }

 renderTimeline();
}

function renderTimeline() {
 const listEl = document.getElementById("timeline-list");
 if (!listEl || typeof PORTAL_DATA === "undefined") return;
 listEl.innerHTML = "";

 let items = [...(PORTAL_DATA.timeline || [])];
 if (filterMode === "very-important") {
 items = items.filter(i => i.priority === "very-important");
 }

 items.sort((a, b) => {
 const keyA = (a.year * 10000) + ((a.month || 0) * 100) + (a.day || 0);
 const keyB = (b.year * 10000) + ((b.month || 0) * 100) + (b.day || 0);
 return sortAsc ? keyA - keyB : keyB - keyA;
 });

 items.forEach(item => {
 const dateParts = [item.year];
 if (item.month) dateParts.push(String(item.month).padStart(2, "0"));
 if (item.day) dateParts.push(String(item.day).padStart(2, "0"));
 const dateStr = dateParts.join("-");

 const vipBadge = item.priority === "very-important" ? `<span class="vip-tag">★ VERY IMPORTANT</span>` : "";
 const venueText = item.venue && (item.venue[currentLang] || item.venue.en) ? ` • ${item.venue[currentLang] || item.venue.en}` : "";
 const photoHtml = item.photo
 ? `<img src="${item.photo}" alt="" class="t-photo" onclick="openLightbox('${item.photo}')" />`
 : "";

 const div = document.createElement("div");
 div.className = `t-item ${item.priority || "normal"}`;
 div.innerHTML = `
 <div class="t-meta">${dateStr}${venueText}${vipBadge}</div>
 <h3>${item.title[currentLang] || item.title.en}</h3>
 <p>${item.desc[currentLang] || item.desc.en}</p>
 ${photoHtml}
 `;
 listEl.appendChild(div);
 });
}

function openLightbox(src) {
 const img = document.getElementById("lightbox-img");
 const box = document.getElementById("lightbox");
 if (img && box) {
 img.src = src;
 box.classList.remove("hidden");
 }
}

document.querySelectorAll(".lang-btn").forEach(btn => {
 btn.addEventListener("click", () => {
 document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
 btn.classList.add("active");
 currentLang = btn.dataset.lang;
 renderAll();
 });
});

const filterAllBtn = document.getElementById("btn-filter-all");
const filterVipBtn = document.getElementById("btn-filter-vip");
const sortToggleBtn = document.getElementById("btn-sort-toggle");

if (filterAllBtn) {
 filterAllBtn.addEventListener("click", () => {
 filterMode = "all";
 filterAllBtn.classList.add("active");
 if (filterVipBtn) filterVipBtn.classList.remove("active");
 renderTimeline();
 });
}

if (filterVipBtn) {
 filterVipBtn.addEventListener("click", () => {
 filterMode = "very-important";
 filterVipBtn.classList.add("active");
 if (filterAllBtn) filterAllBtn.classList.remove("active");
 renderTimeline();
 });
}

if (sortToggleBtn) {
 sortToggleBtn.addEventListener("click", () => {
 sortAsc = !sortAsc;
 renderAll();
 });
}

// Date Auto-Slot + Pincode Autofill
const dateInput = document.getElementById("event-date");
const slotSelect = document.getElementById("event-slot");
const pincodeInput = document.getElementById("event-pincode");
const addressInput = document.getElementById("event-address");

if (dateInput && slotSelect) {
 if (!dateInput.value) {
 const tom = new Date(Date.now() + 86400000);
 dateInput.value = tom.toISOString().split("T")[0];
 }
 function autoSelectSlotFromDate() {
 if (!dateInput.value) return;
 const d = new Date(dateInput.value + "T00:00:00");
 const day = d.getDay();
 slotSelect.value = (day === 0 || day === 6) ? "1 Hour 30 Minutes" : "60 Minutes (1 Hour)";
 }
 autoSelectSlotFromDate();
 dateInput.addEventListener("change", autoSelectSlotFromDate);
}

const LOCAL_PIN_MAP = {
 "533229": "Palivela, Kothapeta, Dr. B.R. Ambedkar Konaseema, Andhra Pradesh",
 "502329": "Rudraram, Sangareddy, Telangana"
};

async function autofillAddressFromPincode() {
 if (!pincodeInput || !addressInput) return;
 const pin = pincodeInput.value.replace(/\D/g, "").slice(0, 6);
 if (pin.length !== 6) return;

 if (LOCAL_PIN_MAP[pin]) {
 addressInput.value = LOCAL_PIN_MAP[pin];
 return;
 }
 try {
 const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
 const data = await res.json();
 if (Array.isArray(data) && data[0] && data[0].Status === "Success" && data[0].PostOffice && data[0].PostOffice.length) {
 const po = data[0].PostOffice[0];
 const parts = [po.Name, po.Block && po.Block !== "NA" ? po.Block : "", po.District, po.State].filter(Boolean);
 addressInput.value = [...new Set(parts)].join(", ");
 }
 } catch (e) {}
}

if (pincodeInput) {
 pincodeInput.addEventListener("input", autofillAddressFromPincode);
 pincodeInput.addEventListener("blur", autofillAddressFromPincode);
}

// Requests Tracker (Seen / Replied / Pending)
function loadBookingRequests() {
 try {
 return JSON.parse(localStorage.getItem(REQUESTS_STORAGE_KEY) || "[]");
 } catch (err) {
 return [];
 }
}

function saveBookingRequests(list) {
 localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(list));
}

function setRequestStatus(id, status) {
 const updated = loadBookingRequests().map(item =>
 item.id === id ? { ...item, status } : item
 );
 saveBookingRequests(updated);
 renderBookingRequests();
}

function deleteBookingRequest(id) {
 const updated = loadBookingRequests().filter(item => item.id !== id);
 saveBookingRequests(updated);
 renderBookingRequests();
}

function renderBookingRequests() {
 const container = document.getElementById("requests-list");
 if (!container) return;

 const all = loadBookingRequests();
 const visible = requestFilter === "all"
 ? all
 : all.filter(item => item.status === requestFilter);

 if (!visible.length) {
 container.innerHTML = `<p class="muted">No requests in "${requestFilter}".</p>`;
 return;
 }

 container.innerHTML = "";
 visible.forEach(req => {
 const card = document.createElement("div");
 card.className = "request-card";
 card.innerHTML = `
 <div class="request-top">
 <strong>${req.name} (${req.phone})</strong>
 <span class="status-pill status-${req.status}">${req.status}</span>
 </div>
 <div class="request-meta">
 <strong>Date:</strong> ${req.date} | <strong>Slot:</strong> ${req.slot}<br/>
 <strong>Address:</strong> ${req.address} — PIN: ${req.pincode}<br/>
 <strong>Katha:</strong> ${req.kathaTitle}
 </div>
 <div class="request-actions">
 <button type="button" class="status-btn" onclick="setRequestStatus('${req.id}', 'seen')">Seen</button>
 <button type="button" class="status-btn" onclick="setRequestStatus('${req.id}', 'replied')">Replied</button>
 <button type="button" class="status-btn" onclick="setRequestStatus('${req.id}', 'pending')">Pending</button>
 <button type="button" class="status-btn delete-btn" onclick="deleteBookingRequest('${req.id}')">Remove</button>
 </div>
 `;
 container.appendChild(card);
 });
}

document.querySelectorAll("[data-req-filter]").forEach(btn => {
 btn.addEventListener("click", () => {
 document.querySelectorAll("[data-req-filter]").forEach(b => b.classList.remove("active"));
 btn.classList.add("active");
 requestFilter = btn.dataset.reqFilter;
 renderBookingRequests();
 });
});

// Booking Form Submit
const bookingFormEl = document.getElementById("booking-form");
if (bookingFormEl) {
 bookingFormEl.addEventListener("submit", function(e) {
 e.preventDefault();

 const name = (document.getElementById("caller-name") ? document.getElementById("caller-name").value : "").trim();
 const phone = (document.getElementById("caller-phone") ? document.getElementById("caller-phone").value : "").trim();
 const date = document.getElementById("event-date") ? document.getElementById("event-date").value : "";
 const slot = document.getElementById("event-slot") ? document.getElementById("event-slot").value : "60 Minutes (1 Hour)";
 const pincode = (document.getElementById("event-pincode") ? document.getElementById("event-pincode").value : "").trim();
 const address = (document.getElementById("event-address") ? document.getElementById("event-address").value : "").trim();
 const selectedKatha = document.getElementById("event-katha") ? document.getElementById("event-katha").value : "Bobbili Yuddham (బొబ్బిలి యుద్ధం)";
 const customKatha = (document.getElementById("custom-katha") ? document.getElementById("custom-katha").value : "").trim();

 if (!name || !phone || !date || !pincode || !address) {
 alert("Please fill Name, Phone, Date, Pincode, and Address.");
 return;
 }

 const kathaTitle = customKatha ? `${selectedKatha} - ${customKatha}` : selectedKatha;
 const summary = `Namaskaram! Booking from ${name} (${phone}) on ${date} | Slot: ${slot}. Address: ${address} (PIN: ${pincode}). Katha: ${kathaTitle}.`;

 const summaryBox = document.getElementById("confirm-summary");
 if (summaryBox) summaryBox.textContent = summary;

 const currentList = loadBookingRequests();
 currentList.unshift({
 id: String(Date.now()),
 name,
 phone,
 date,
 slot,
 pincode,
 address,
 kathaTitle,
 status: "pending"
 });
 saveBookingRequests(currentList);
 renderBookingRequests();

 const linksDiv = document.getElementById("direct-contact-links");
 if (linksDiv) {
 linksDiv.innerHTML = "";
 const targetEmail = (typeof PORTAL_DATA !== "undefined" && PORTAL_DATA.email) ? PORTAL_DATA.email : "viswasriburrakathadhalam@gmail.com";

 const mailA = document.createElement("a");
 mailA.href = `mailto:${targetEmail}?subject=${encodeURIComponent("Burrakatha Booking: " + name + " (" + date + ")")}&body=${encodeURIComponent(summary)}`;
 mailA.className = "btn btn-gold";
 mailA.textContent = `Send Email (${targetEmail})`;
 linksDiv.appendChild(mailA);

 const waA = document.createElement("a");
 waA.href = `https://wa.me/918247762827?text=${encodeURIComponent(summary)}`;
 waA.target = "_blank";
 waA.rel = "noopener noreferrer";
 waA.className = "btn btn-outline";
 waA.style.background = "#16a34a";
 waA.style.color = "#fff";
 waA.style.borderColor = "#16a34a";
 waA.textContent = "WhatsApp (8247762827)";
 linksDiv.appendChild(waA);

 const callA = document.createElement("a");
 callA.href = "tel:+919866358746";
 callA.className = "btn btn-outline";
 callA.style.color = "#4a0e17";
 callA.textContent = "Call (9866358746)";
 linksDiv.appendChild(callA);
 }

 const confirmBox = document.getElementById("booking-confirm");
 if (confirmBox) {
 confirmBox.classList.remove("hidden");
 confirmBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
 }
 });
}

// QR Scanners
if (typeof PORTAL_DATA !== "undefined") {
 const qrWeb = document.getElementById("qr-website");
 const qrIg = document.getElementById("qr-insta");
 if (qrWeb) qrWeb.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(PORTAL_DATA.siteUrl)}`;
 if (qrIg) qrIg.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(PORTAL_DATA.instagramUrl)}`;
}

// Scroll reveal
const observer = new IntersectionObserver(entries => {
 entries.forEach(e => {
 if (e.isIntersecting) e.target.classList.add("visible");
 });
}, { threshold: 0.05 });
document.querySelectorAll(".reveal").forEach(el => {
 const rect = el.getBoundingClientRect();
 if (rect.top < window.innerHeight * 0.95) el.classList.add("visible");
 observer.observe(el);
});

renderAll();
renderBookingRequests();


/* =========================================================
 SCROLL REVEAL & SLIDE TRANSITION POLISH
 ========================================================= */
(function initMesmerizingMotion() {
 if (typeof window === "undefined") return;

 function setupReveals() {
 const targets = document.querySelectorAll(
 "section, .section, .card, .panel, .box, .credential-card, .artist-card, .repertoire-card, .slideshow-card"
 );
 if (!targets.length) return;

 targets.forEach((el, idx) => {
 if (!el.classList.contains("reveal-ready")) {
 el.classList.add("reveal-ready");
 el.style.transitionDelay = `${Math.min((idx % 4) * 75, 225)}ms`;
 }
 });

 if (!("IntersectionObserver" in window)) {
 targets.forEach((el) => el.classList.add("is-visible"));
 return;
 }

 const observer = new IntersectionObserver(
 (entries) => {
 entries.forEach((entry) => {
 if (entry.isIntersecting) {
 entry.target.classList.add("is-visible");
 observer.unobserve(entry.target);
 }
 });
 },
 { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
 );

 targets.forEach((el) => observer.observe(el));
 }

 function pulseSlideImage() {
 const img = document.getElementById("slide-img");
 if (!img) return;
 img.style.opacity = "0.65";
 requestAnimationFrame(() => {
 setTimeout(() => {
 img.style.opacity = "1";
 }, 90);
 });
 }

 if (document.readyState === "loading") {
 document.addEventListener("DOMContentLoaded", setupReveals);
 } else {
 setupReveals();
 }

 document.addEventListener("click", (e) => {
 if (e.target && e.target.closest("#slide-img, .slideshow-controls button, [data-slide]")) {
 pulseSlideImage();
 }
 });
})();


/* =========================================================
   HIDDEN INTERACTIVE FEATURES & FULL SLIDESHOW SYNC
   ========================================================= */
(function initHiddenHeritageFeatures() {
  if (typeof window === "undefined") return;

  function toggleVault(forceState) {
    const modal = document.getElementById("hidden-heritage-vault");
    if (!modal) return;
    const nextHidden = typeof forceState === "boolean" ? !forceState : !modal.hasAttribute("hidden");
    if (nextHidden) {
      modal.setAttribute("hidden", "");
    } else {
      modal.removeAttribute("hidden");
    }
  }

  function toggleSpotlight() {
    document.body.classList.toggle("spotlight-active");
  }

  function jumpToBooking() {
    const target =
      document.getElementById("booking") ||
      document.querySelector('[id*="book"], [class*="booking"], form');
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("#palivela-vault-trigger")) {
      toggleVault(true);
    } else if (e.target.closest("#close-vault-btn")) {
      toggleVault(false);
    } else if (e.target.id === "hidden-heritage-vault") {
      toggleVault(false);
    }
  });

  document.addEventListener("dblclick", (e) => {
    if (e.target.closest("#main-still-stage, .slideshow-card")) {
      toggleSpotlight();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
      const k = e.key.toLowerCase();
      if (k === "p") {
        e.preventDefault();
        toggleVault();
      } else if (k === "s") {
        e.preventDefault();
        toggleSpotlight();
      } else if (k === "b") {
        e.preventDefault();
        jumpToBooking();
      }
    } else if (e.key === "Escape") {
      toggleVault(false);
      document.body.classList.remove("spotlight-active");
    }
  });
})();


/* =========================================================
   FLOATING GOLDEN STAGE PARTICLES & INTERACTIVE TILT
   ========================================================= */
(function initStageMagic() {
  if (typeof window === "undefined") return;

  function createParticles() {
    if (document.getElementById("vs-stage-particles")) return;
    const layer = document.createElement("div");
    layer.id = "vs-stage-particles";
    layer.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 18; i++) {
      const dot = document.createElement("span");
      dot.className = "vs-ember";
      dot.style.left = `${(i * 5.7) % 100}%`;
      dot.style.animationDelay = `${(i * 0.65) % 8}s`;
      dot.style.animationDuration = `${8 + (i % 6) * 2}s`;
      const size = 4 + (i % 4) * 2;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      layer.appendChild(dot);
    }
    document.body.appendChild(layer);
  }

  function fixSlideSrcEncoding() {
    const img = document.getElementById("slide-img");
    if (!img) return;
    const obs = new MutationObserver(() => {
      const raw = img.getAttribute("src") || "";
      if (raw && raw.includes(" ") && !raw.includes("%20")) {
        img.setAttribute("src", encodeURI(raw));
      }
    });
    obs.observe(img, { attributes: true, attributeFilter: ["src"] });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      createParticles();
      fixSlideSrcEncoding();
    });
  } else {
    createParticles();
    fixSlideSrcEncoding();
  }
})();
