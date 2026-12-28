const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

$("#year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("visible"); });
}, { threshold: .12 });
$$(".reveal").forEach(el => observer.observe(el));

$("#menuToggle").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$$("nav a").forEach(a => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  $("#themeToggle").textContent = document.body.classList.contains("light") ? "☀" : "◐";
});

let reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const motionToggle = $("#motionToggle");
function applyMotionPreference() {
  document.body.classList.toggle("reduce-motion", reducedMotion);
  if (motionToggle) {
    motionToggle.setAttribute("aria-pressed", String(reducedMotion));
    motionToggle.textContent = reducedMotion ? "Enable motion" : "Reduce motion";
  }
}
if (motionToggle) motionToggle.addEventListener("click", () => {
  reducedMotion = !reducedMotion;
  applyMotionPreference();
  syncMotionAnimation();
});
applyMotionPreference();

const viewKey = "aravind_portfolio_views";
let views = Number(localStorage.getItem(viewKey) || 0) + 1;
localStorage.setItem(viewKey, views);
$("#viewCount").textContent = views.toLocaleString();

/* ---------- Chat ---------- */
const chatPanel = $("#chatPanel");
const chatBackdrop = $("#chatBackdrop");
function toggleChat(open) {
  chatPanel.classList.toggle("open", open);
  chatPanel.setAttribute("aria-hidden", String(!open));
  chatBackdrop.classList.toggle("open", open);
  if (open) setTimeout(() => $("#chatInput").focus(), 180);
}
$("#openChat").addEventListener("click", () => toggleChat(true));
$("#closeChat").addEventListener("click", () => toggleChat(false));
chatBackdrop.addEventListener("click", () => toggleChat(false));

const fab = $("#chatbot-fab");
if (fab) {
  const revealFab = () => fab.classList.toggle("is-visible", window.scrollY > window.innerHeight * .65);
  window.addEventListener("scroll", revealFab, { passive: true });
  revealFab();
  fab.addEventListener("click", () => toggleChat(!chatPanel.classList.contains("open")));
}

const knowledge = [
  { keys: ["who", "about", "aravind", "profile", "introduce"], answer: "Aravind Bommalata is a Machine Learning Engineer and medical AI researcher working on trustworthy multimodal learning for neuroimaging. He has industry experience in medical imaging, failure-mode analysis, clinical-readiness validation, MLOps and edge AI." },
  { keys: ["education", "educational", "academic", "studied", "study", "degree", "qualification", "masters", "master", "msc", "university"], answer: "Aravind completed an MSc in Embedded Systems at Coventry University (UK) in 2019, awarded with Distinction. His thesis built a deep-CNN healthcare platform, later published as a Springer Nature chapter." },
  { keys: ["experience", "career", "worked", "work", "employment", "professional", "years", "timeline", "history", "job"], answer: "Aravind worked in financial services from 2014 to 2017, then moved into machine learning. He has been an ML Engineer at Intel TechWorks and a Senior ML Engineer at Intellitech Solutions and Quantum TechWorks (October 2024 to March 2026), where he worked in a seven-person team on 3D MRI segmentation for an enterprise healthcare client. He left industry in March 2026 to pursue research full-time." },
  { keys: ["research", "alzheimer", "alzheimers", "adni", "multimodal", "focus", "trustworthy", "uncertainty"], answer: "Since April 2026 Aravind has been doing independent research on trustworthy multimodal Alzheimer's AI. He is fusing 3D MRI, PET and clinical records from ADNI, using subject-disjoint evaluation, calibrated uncertainty and explainability (Grad-CAM, SHAP). The work is in progress and no results are reported yet." },
  { keys: ["project", "projects", "license", "licence", "plate", "alpr", "chest", "cancer", "mri", "segmentation", "quantum"], answer: "Selected work: a team project on multi-site brain MRI segmentation (10% relative Dice gain over a standard 3D U-Net; details confidential), chest X-ray disease detection (88.3% normal vs TB on unseen data), licence-plate recognition for edge deployment (94.21% on internal test images), breast cancer screening with Shearlet and SVM (94.6% sensitivity on 126 regions), and an integrated healthcare platform using deep CNNs." },
  { keys: ["publication", "publications", "paper", "published", "springer", "chapter"], answer: "His publications are a 2024 Springer Nature chapter on an integrated healthcare platform using deep convolutional neural networks (with Dr Arfan Ghani), plus two 2018 IJIEMR papers on an automatic human defense system using nanoids and on home automation and security using IoT." },
  { keys: ["skills", "skill", "technology", "technologies", "tools", "stack", "python", "pytorch"], answer: "His toolkit includes Python, MATLAB, Java, Embedded C/C++, TensorFlow, PyTorch, Keras, OpenCV, YOLO, EasyOCR, SHAP, Grad-CAM, MLflow, Docker, Azure and AWS. See the Technology stack section for the full filterable list." },
  { keys: ["certification", "certifications", "certificate", "ibm", "coursera"], answer: "Aravind holds the IBM AI Engineering Professional Certificate and the AI for Medicine Specialization (Coursera), both from 2020." },
  { keys: ["award", "awards", "achievement", "recognition"], answer: "He received the Pan India Best Employee of the Year award from SBI Cards in 2015." },
  { keys: ["contact", "email", "reach", "linkedin", "github", "collaborate", "collaboration", "phd"], answer: "Aravind is open to research conversations, PhD opportunities and collaboration. Use the Email me, LinkedIn and GitHub buttons in the Contact section." },
  { keys: ["cv", "resume", "download"], answer: "Use the Download my CV button near the top of the portfolio or the QR code in the Contact section." }
];

function getReply(text) {
  const q = String(text || "").toLowerCase().normalize("NFKD").replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
  const words = q.split(" ").filter(w => w.length > 2);
  if (!words.length) return "Ask me anything about Aravind’s research, education, career, projects, publications, skills or certifications.";
  const scored = knowledge.map(item => ({
    item,
    score: words.reduce((n, w) => n + (item.keys.some(k => k === w || (w.length > 3 && (k.includes(w) || w.includes(k)))) ? 1 : 0), 0)
  })).sort((a, b) => b.score - a.score);
  if (scored[0].score > 0) return scored[0].item.answer;
  return "I couldn’t find a reliable answer to that in the portfolio knowledge. Try asking about Aravind’s research, education, career, projects, publications, skills or certifications.";
}
function addMessage(text, type) {
  const el = document.createElement("div");
  el.className = `message ${type}`;
  el.textContent = text;
  $("#chatMessages").appendChild(el);
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
}
function submitChat(text) {
  if (!text.trim()) return;
  addMessage(text, "user");
  $("#chatInput").value = "";
  setTimeout(() => addMessage(getReply(text), "bot"), 350);
}
$("#chatForm").addEventListener("submit", e => { e.preventDefault(); submitChat($("#chatInput").value); });
$$(".suggestions button").forEach(b => b.addEventListener("click", () => submitChat(b.textContent)));

/* ---------- Neural canvas ---------- */
const canvas = $("#neuralCanvas"), ctx = canvas.getContext("2d", { alpha: true });
let particles = [], width, height, animationFrame = null, pixelRatio = 1;
function resize() {
  pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  width = innerWidth; height = innerHeight;
  canvas.width = Math.round(width * pixelRatio); canvas.height = Math.round(height * pixelRatio);
  canvas.style.width = width + "px"; canvas.style.height = height + "px";
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(75, Math.floor(width / 18)) }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - .5) * .30, vy: (Math.random() - .5) * .30, r: Math.random() * 1.45 + .5 }));
}
function draw() {
  if (document.body.classList.contains("reduce-motion")) { ctx.clearRect(0, 0, width, height); animationFrame = null; return; }
  ctx.clearRect(0, 0, width, height);
  const color = document.body.classList.contains("light") ? "35,110,105" : "109,240,198";
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(${color},.58)`; ctx.fill();
    particles.forEach(q => {
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 125) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = `rgba(${color},${.14 * (1 - d / 125)})`; ctx.lineWidth = .65; ctx.stroke(); }
    });
  });
  animationFrame = requestAnimationFrame(draw);
}
function syncMotionAnimation() {
  if (document.body.classList.contains("reduce-motion")) { if (animationFrame !== null) cancelAnimationFrame(animationFrame); animationFrame = null; return; }
  if (animationFrame === null) draw();
}
resize(); addEventListener("resize", resize); syncMotionAnimation();

/* ---------- Scroll, vision story ---------- */
(function () {
  const progress = $("#scrollProgress");
  const lenis = window.Lenis ? new Lenis({ duration: 1.15, smoothWheel: true, smoothTouch: true, syncTouch: true }) : null;
  if (window.ScrollTrigger && window.gsap) gsap.registerPlugin(ScrollTrigger);
  if (lenis && window.gsap) {
    lenis.on("scroll", () => window.ScrollTrigger && ScrollTrigger.update());
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  if (progress) window.addEventListener("scroll", () => progress.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + "%");

  const title = $("#storyTitle"), text = $("#storyText");
  const scenes = [
    ["Understand the patient.", "Long-term aim: develop medical AI that reads multimodal clinical signals and understands how disease evolves in individual patients."],
    ["Predict the trajectory.", "Model how disease may progress in an individual patient: not only what is visible today, but what may happen next."],
    ["Stay reliable under change.", "Keep predictions calibrated and explanations faithful when scanners, sites or available modalities change."],
    ["Support better decisions.", "Work toward clinical decision support that clinicians can verify, question and trust."]
  ];
  if (!title || !window.gsap) return;
  const vision = $("#vision");
  const state = { index: 0, busy: false };
  const renderScene = (i) => {
    title.textContent = scenes[i][0];
    text.textContent = scenes[i][1];
    $$(".story-stepper span").forEach((n, j) => n.classList.toggle("active", i === j));
    gsap.fromTo([title, text], { y: reducedMotion ? 0 : 10, opacity: reducedMotion ? 1 : .35 }, { y: 0, opacity: 1, duration: reducedMotion ? .01 : .32, ease: "power2.out", stagger: reducedMotion ? 0 : .04 });
  };
  renderScene(0);

  function goTo(i) {
    state.busy = true; state.index = i; renderScene(i);
    setTimeout(() => state.busy = false, 550);
  }
  function change(direction) {
    if (state.busy) return;
    if (state.index === 0 && direction < 0) return;
    if (state.index === scenes.length - 1 && direction > 0) {
      const next = $("#research");
      if (next) {
        state.busy = true;
        if (lenis) lenis.scrollTo(next, { offset: 0, duration: 1 });
        else next.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => state.busy = false, 900);
      }
      return;
    }
    goTo(Math.max(0, Math.min(scenes.length - 1, state.index + direction)));
  }
  if (vision) {
    vision.addEventListener("wheel", e => {
      const rect = vision.getBoundingClientRect();
      const inside = rect.top <= innerHeight * .35 && rect.bottom >= innerHeight * .65;
      if (!inside || Math.abs(e.deltaY) < 8) return;
      if (state.index === 0 && e.deltaY < 0) return;
      e.preventDefault();
      change(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });
    let startY = 0;
    vision.addEventListener("touchstart", e => { if (e.touches.length === 1) startY = e.touches[0].clientY; }, { passive: true });
    vision.addEventListener("touchend", e => {
      if (!startY || state.busy) return;
      const dist = startY - e.changedTouches[0].clientY; startY = 0;
      if (Math.abs(dist) >= 45) change(dist > 0 ? 1 : -1);
    }, { passive: true });
    $$(".story-stepper span").forEach((step, index) => {
      step.style.cursor = "pointer"; step.setAttribute("role", "button"); step.setAttribute("tabindex", "0");
      step.addEventListener("click", () => { if (!state.busy && index !== state.index) goTo(index); });
      step.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); step.click(); } });
    });
  }
  gsap.to(".story-core", { rotation: reducedMotion ? 0 : 360, scale: reducedMotion ? 1 : 1.08, ease: "none", scrollTrigger: { trigger: "#vision", start: "top top", end: "bottom bottom", scrub: 1 } });
  gsap.to(".story-ring", { rotation: reducedMotion ? 0 : 180, ease: "none", scrollTrigger: { trigger: "#vision", start: "top top", end: "bottom bottom", scrub: 1 } });
})();

/* ---------- Email reveal and toolkit ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const emailBtn = $(".email-reveal-btn");
  const email = $("#contactEmail");
  if (emailBtn && email) emailBtn.addEventListener("click", () => {
    const show = email.hasAttribute("hidden");
    email.toggleAttribute("hidden", !show);
    emailBtn.setAttribute("aria-expanded", String(show));
  });

  const toolkitData = {
    all: ["Python", "MATLAB", "Java", "Embedded C/C++", "TensorFlow", "PyTorch", "Keras", "LLMs", "CNN", "GNN", "OpenCV", "YOLO", "EasyOCR", "Tesseract", "Image Segmentation", "Anomaly Detection", "SHAP", "Grad-CAM", "NLTK", "TextBlob", "Tokenization", "Named Entity Recognition", "MLflow", "Docker", "Git", "Jira", "Jenkins", "Grafana", "Azure", "AWS", "GCP", "REST APIs", "Microservices", "FPGA", "Arduino", "STM32", "Beaglebone Black", "8052", "PIC", "MySQL", "SQL", "MongoDB", "Cassandra"],
    programming: ["Python", "MATLAB", "Java", "Embedded C/C++"],
    ml: ["TensorFlow", "PyTorch", "Keras", "LLMs", "CNN", "GNN", "Explainable AI"],
    imaging: ["OpenCV", "YOLO", "EasyOCR", "Tesseract", "Image Segmentation", "Anomaly Detection", "SHAP", "Grad-CAM"],
    databases: ["MySQL", "SQL", "MongoDB", "Cassandra"],
    cloud: ["Azure", "AWS", "GCP", "REST APIs", "Microservices"],
    embedded: ["FPGA", "Arduino", "STM32", "Beaglebone Black", "8052", "PIC"],
    mlops: ["MLflow", "Docker", "Git", "Jira", "Jenkins", "Grafana"]
  };
  const labels = { all: "All", programming: "Programming", ml: "ML / DL", imaging: "Imaging", databases: "Databases", cloud: "Cloud", embedded: "Embedded", mlops: "MLOps" };
  const buttons = $$(".toolkit-filter-btn");
  const items = $("#toolkit-items");
  const current = $("#toolkit-current");
  function renderToolkit(key) {
    if (!items) return;
    current.textContent = labels[key] || key;
    items.innerHTML = toolkitData[key].map(item => `<span>${item}</span>`).join("");
  }
  buttons.forEach(btn => btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.toggle("active", b === btn));
    renderToolkit(btn.dataset.toolkit);
  }));
  renderToolkit("ml");
});

/* ---------- Background parallax ---------- */
(() => {
  if (!canvas) return;
  let tx = 0, ty = 0, cx = 0, cy = 0, st = 0, sc = 0;
  window.addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - .5) * 18; ty = (e.clientY / innerHeight - .5) * 12; }, { passive: true });
  window.addEventListener("scroll", () => { st = window.scrollY; }, { passive: true });
  (function parallax() {
    if (document.body.classList.contains("reduce-motion")) canvas.style.transform = "none";
    else {
      cx += (tx - cx) * .035; cy += (ty - cy) * .035; sc += (st - sc) * .045;
      const depth = Math.min(sc * .018, 24);
      canvas.style.transform = `translate3d(${cx * .12}px,${cy * .12 - depth * .18}px,0)`;
    }
    requestAnimationFrame(parallax);
  })();
})();
