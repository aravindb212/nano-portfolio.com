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
  fab.addEventListener("click", () => toggleChat(!chatPanel.classList.contains("open")));
  const revealFab = () => fab.classList.toggle("is-visible", window.scrollY > window.innerHeight * .65);
  window.addEventListener("scroll", revealFab, { passive: true });
  revealFab();
}

const knowledge = [
  { keys: ["who is", "about aravind", "introduce", "profile", "summary", "tell me about"],
    answer: "Aravind Bommalata is a machine learning engineer and healthcare AI researcher with an MSc in Embedded Systems (Distinction, Coventry University) and nearly seven years of industry experience in deep learning, computer vision and MLOps, including 3D segmentation models for brain MRI. Since April 2026 he has been doing full-time independent research on explainable multimodal AI for early Alzheimer's detection, and he is seeking doctoral research in trustworthy medical AI." },
  { keys: ["research focus", "research interest", "interests", "focus", "trustworthy", "robust", "calibrat", "uncertainty", "missing", "domain shift"],
    answer: "His research interests are: (1) neuroimaging and 3D medical image analysis, with robustness to missing or shifted data; (2) trustworthy medical AI that is explainable and well calibrated, with reliable uncertainty estimates; (3) medical imaging and computer vision; (4) clinical MLOps, meaning safety monitoring and governed model updates; and (5) resource-efficient healthcare AI on embedded and edge devices." },
  { keys: ["alzheimer", "adni", "dementia", "multimodal", "pet", "independent research"],
    answer: "Since April 2026 Aravind has been developing an explainable multimodal pipeline that classifies participants as cognitively normal, mild cognitive impairment or Alzheimer's disease from 3D MRI, PET and clinical data in ADNI. He began with a paired MRI-PET subset of 182 participants (56 CN, 72 MCI, 54 AD) under subject-disjoint splits, where standard 3D CNN and Vision Transformer baselines overfitted. He is now working with the full available ADNI dataset, keeping subjects with missing modalities for training. The model pairs a pretrained encoder with cross-attention and a graph network over brain regions, uses Grad-CAM and SHAP, and is being extended with a neural-ODE graph network for progression across irregular visits. Evaluation (AUROC and calibration error, subject-disjoint cross-validation) is in progress, so no results are reported yet." },
  { keys: ["quantum", "segmentation", "brain mri", "dice", "latency", "monai", "unet", "u-net", "3d"],
    answer: "At Quantum TechWorks (Oct 2024 to Mar 2026) Aravind was a Senior Machine Learning Engineer on a healthcare MRI analysis platform for enterprise healthcare clients, working in a team of seven engineers. He worked on volumetric CNNs (3D Residual U-Net and 3D ResNet-50) for segmentation, anomaly detection and clinical decision support, using multi-sequence brain MRI (T1w, T1ce, T2w, FLAIR) in DICOM with 3D preprocessing in MONAI. The team achieved a 10% relative Dice improvement over a standard 3D U-Net baseline on multi-site data and cut inference latency by 25% against the earlier rule-based pipeline. He also explained model behaviour and failure modes to clinical and executive stakeholders. Client details are confidential." },
  { keys: ["intellitech", "chatbot", "llm", "rag", "retail", "shelf"],
    answer: "At Intellitech Solutions (Jan 2023 to Sep 2024) Aravind was a Senior Machine Learning Engineer. He built deep learning models for a Digital Shelf Label automation project (object detection and text recognition) and developed an LLM-based conversational chatbot using retrieval-augmented generation, quantisation and caching, which raised response accuracy by 18% and cut latency by 30%. He also mentored a team of eight and set up automated MLOps workflows on Azure Kubernetes Service with GitHub Actions, MLflow and Grafana, reducing manual retraining effort by 40%." },
  { keys: ["intel", "techworks llc"],
    answer: "At Intel TechWorks LLC (Jul 2019 to Dec 2022) Aravind was a Machine Learning Engineer. He developed and deployed real-time computer vision and NLP models for licence-plate recognition and OCR-based detection, built annotation and preprocessing pipelines, and integrated models into REST APIs and microservices." },
  { keys: ["license", "licence", "plate", "alpr", "ocr", "raspberry", "coral", "edge"],
    answer: "In the licence-plate recognition team project (2019 to 2021), Aravind built the data preprocessing, OCR pipeline, model testing and REST APIs in Python, TensorFlow, OpenCV, Tesseract and EasyOCR. The real-time system ran YOLOv3-tiny and YOLOv4-tiny detectors on a Raspberry Pi 4 with a Google Coral Edge TPU. It reached 94.21% end-to-end recognition accuracy on an internal set of over 1,000 highway vehicle images, with plate detection at 45 fps." },
  { keys: ["chest", "x-ray", "xray", "tuberculosis", "pneumonia", "thesis", "msc project"],
    answer: "For his MSc thesis (2019, updated 2023) Aravind designed, implemented and evaluated a deep CNN pipeline to classify chest X-rays as normal, pneumonia or tuberculosis, using 4,659 images and a held-out test set of 430. Test accuracy was 88.3% for normal versus tuberculosis (ROC-AUC 0.98), 90.4% for normal versus pneumonia (ROC-AUC 0.88) and 80.2% across three classes, compared with AlexNet, GoogLeNet and ResNet101 baselines." },
  { keys: ["breast", "mammogra", "shearlet", "svm", "capstone", "b.tech", "btech"],
    answer: "His B.Tech capstone project (2014) classified 126 mammogram regions from the MIAS database using shearlet-transform energy features and an SVM, in two stages (normal versus abnormal, then benign versus malignant). It reached 94.6% sensitivity for abnormal and 94.7% for malignant regions, with 88.6% and 94.6% specificity for normal and benign regions respectively." },
  { keys: ["education", "degree", "qualification", "msc", "master", "coventry", "university", "studied", "academic"],
    answer: "Aravind holds an MSc in Embedded Systems from Coventry University, UK (May 2018 to May 2019, Distinction at 70%), with a thesis on a deep-CNN healthcare platform that became a 2024 Springer Nature chapter. He also holds a B.Tech in Electronics and Communication Engineering (Distinction, JNTU Anantapur, 2010 to 2014)." },
  { keys: ["experience", "career", "worked", "employment", "timeline", "history", "years", "roles", "jobs"],
    answer: "Aravind's career: Senior ML Engineer at Quantum TechWorks (Oct 2024 to Mar 2026); Senior ML Engineer at Intellitech Solutions (Jan 2023 to Sep 2024); ML Engineer at Intel TechWorks LLC (Jul 2019 to Dec 2022); associate roles in financial services (Nov 2014 to Jan 2017); and embedded project training (2014 and 2017 to 2018). He has nearly seven years of industry experience in machine learning, and left industry in March 2026 for full-time independent research." },
  { keys: ["publication", "paper", "published", "chapter", "springer", "journal", "ghani", "manuscript"],
    answer: "Publications: a 2024 Springer Nature book chapter co-authored with Prof. Arfan Ghani, 'Design and development of an integrated healthcare platform using deep convolutional neural networks (DCNNs)', where Aravind designed, implemented and evaluated the CNN pipeline and wrote the chapter. He also has two 2018 IJIEMR journal articles (automatic human defence system using nanoids; advanced home automation and security system with energy management using IoT). A manuscript on explainable multimodal AI for early Alzheimer's detection is in preparation." },
  { keys: ["skill", "technolog", "tool", "stack", "python", "pytorch", "tensorflow", "framework", "language"],
    answer: "Programming: Python, MATLAB, Java, embedded C/C++. Deep learning: PyTorch, TensorFlow, Keras, CNN/ResNet/DenseNet, 3D Residual U-Net, 3D ResNet-50, YOLO, LLM applications and RAG. Medical imaging: MONAI, DICOM, 3D MRI, PET, ADNI, chest X-ray and mammography datasets. Explainable AI: Grad-CAM, SHAP. MLOps: Docker, Kubernetes, AKS, MLflow, GitHub Actions, Azure DevOps, Jenkins, Kafka, Prometheus, Grafana, Azure and AWS. Embedded: FPGA, STM32, Arduino, BeagleBone Black, Raspberry Pi 4, Google Coral Edge TPU. Use the technology filter on the page for the full list." },
  { keys: ["explainab", "grad-cam", "gradcam", "shap", "xai", "interpret"],
    answer: "Aravind uses Grad-CAM and SHAP in his independent Alzheimer's research, and he has explained model behaviour and failure modes to clinical and executive stakeholders in industry. His wider research goal is explanations that stay faithful under missing data and site shift." },
  { keys: ["mlops", "deploy", "docker", "kubernetes", "azure", "aws", "pipeline"],
    answer: "Aravind has built CI/CD and MLOps pipelines on Azure and AWS using Docker, Kubernetes, MLflow, GitHub Actions and Grafana/Prometheus monitoring, and has deployed models through Azure Kubernetes Service. His research interest in clinical MLOps covers safety monitoring and governed model updates for imaging AI." },
  { keys: ["certification", "certificate", "ibm", "coursera", "course"],
    answer: "Certifications: IBM AI Engineering Professional Certificate (2020) and AI for Medicine Specialization from Coursera (2020)." },
  { keys: ["award", "achievement", "recognition", "sbi"],
    answer: "Aravind received the Pan India Best Employee of the Year award from SBI Cards in 2015, for performance in card operations." },
  { keys: ["teach", "train", "mentor", "tutor", "student"],
    answer: "Aravind has experience as an embedded project trainer (2014 and 2017 to 2018), teaching microcontroller programming and real-time systems to about three batches of 30 students, and has mentored engineering teams in industry." },
  { keys: ["contact", "email", "reach", "hire", "collaborat", "phd", "opportunit", "linkedin", "github"],
    answer: "You can reach Aravind at aravi2nano@gmail.com, or through the LinkedIn and GitHub links in the Contact section. He is open to research conversations, PhD opportunities and collaboration, and is based in Bangalore, India." },
  { keys: ["cv", "resume", "download"],
    answer: "Use the Download my CV button near the top of the page, or scan the QR code in the Contact section." }
];

function getReply(text) {
  const q = String(text || "").toLowerCase().normalize("NFKD").replace(/[’']/g, "").replace(/[^a-z0-9\s.\-]/g, " ").replace(/\s+/g, " ").trim();
  if (!q) return "Ask me about Aravind's research, education, experience, projects, publications, skills or certifications.";
  if (/\b(born|birth|how old|age|phone|number|address)\b/.test(q))
    return "I only share professional information. Ask about Aravind's research, experience, projects, publications or skills, or use the contact options at the bottom of the page.";
  let best = null, bestScore = 0;
  for (const item of knowledge) {
    let score = 0;
    for (const k of item.keys) if (q.includes(k)) score += k.length > 6 ? 2 : 1;
    if (score > bestScore) { best = item; bestScore = score; }
  }
  if (best) return best.answer;
  return "I couldn't find that in the portfolio knowledge. Try asking about Aravind's research, education, experience, projects, publications, skills or certifications.";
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

/* ---------- Scroll motion and vision story ---------- */
(function () {
  const progress = document.getElementById("scrollProgress");
  const lenis = window.Lenis ? new Lenis({ duration: 1.15, smoothWheel: true, smoothTouch: true, syncTouch: true }) : null;
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (lenis && window.gsap) {
    lenis.on("scroll", () => window.ScrollTrigger && ScrollTrigger.update());
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  if (progress) window.addEventListener("scroll", () => progress.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + "%");

  const title = document.getElementById("storyTitle"), text = document.getElementById("storyText");
  const scenes = [
    ["Understand the patient.", "Long-term aim: models that read multimodal clinical signals and understand how disease evolves in an individual patient."],
    ["Predict the trajectory.", "Model how disease may progress in each patient, not only what is visible today, with calibrated uncertainty."],
    ["Test under shift.", "Check whether predictions and explanations stay reliable when modalities are missing or data come from a new site."],
    ["Support better decisions.", "Aim for clinical decision support that clinicians can audit, across scanners, sites and diseases."]
  ];
  if (!title || !window.gsap) return;
  const vision = document.querySelector("#vision");
  const state = { index: 0, busy: false };
  const render = (i) => {
    title.textContent = scenes[i][0];
    text.textContent = scenes[i][1];
    $$(".story-stepper span").forEach((n, j) => n.classList.toggle("active", i === j));
    gsap.fromTo([title, text], { y: reducedMotion ? 0 : 10, opacity: reducedMotion ? 1 : .35 }, { y: 0, opacity: 1, duration: reducedMotion ? .01 : .32, ease: "power2.out", stagger: reducedMotion ? 0 : .04 });
  };
  render(0);

  const goTo = (i) => {
    state.busy = true; state.index = i; render(i);
    setTimeout(() => { state.busy = false; }, 550);
  };
  const change = (dir) => {
    if (state.busy) return;
    if (state.index === 0 && dir < 0) return;
    if (state.index === scenes.length - 1 && dir > 0) {
      const next = document.getElementById("research");
      if (next) {
        state.busy = true;
        if (lenis) lenis.scrollTo(next, { offset: 0, duration: 1 });
        else next.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => { state.busy = false; }, 900);
      }
      return;
    }
    goTo(Math.max(0, Math.min(scenes.length - 1, state.index + dir)));
  };

  if (vision) {
    vision.addEventListener("wheel", (e) => {
      const r = vision.getBoundingClientRect();
      const inside = r.top <= innerHeight * .35 && r.bottom >= innerHeight * .65;
      if (!inside || Math.abs(e.deltaY) < 8) return;
      e.preventDefault();
      change(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });

    let startY = 0;
    vision.addEventListener("touchstart", (e) => { if (e.touches.length === 1) startY = e.touches[0].clientY; }, { passive: true });
    vision.addEventListener("touchend", (e) => {
      if (!startY || state.busy) return;
      const dist = startY - e.changedTouches[0].clientY;
      startY = 0;
      if (Math.abs(dist) < 45) return;
      change(dist > 0 ? 1 : -1);
    }, { passive: true });

    $$(".story-stepper span").forEach((step, i) => {
      step.style.cursor = "pointer";
      step.setAttribute("role", "button");
      step.setAttribute("tabindex", "0");
      step.addEventListener("click", () => { if (!state.busy && i !== state.index) goTo(i); });
      step.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); step.click(); } });
    });
  }
  if (window.ScrollTrigger) {
    gsap.to(".story-core", { rotation: reducedMotion ? 0 : 360, scale: reducedMotion ? 1 : 1.08, ease: "none", scrollTrigger: { trigger: "#vision", start: "top top", end: "bottom bottom", scrub: 1 } });
    gsap.to(".story-ring", { rotation: reducedMotion ? 0 : 180, ease: "none", scrollTrigger: { trigger: "#vision", start: "top top", end: "bottom bottom", scrub: 1 } });
  }
})();

/* ---------- Toolkit filter and email reveal ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const toolkitData = {
    programming: ["Python", "MATLAB", "Java", "Embedded C/C++"],
    ml: ["PyTorch", "TensorFlow", "Keras", "CNN / ResNet / DenseNet", "3D Residual U-Net", "3D ResNet-50", "Hybrid CNN", "YOLO", "Image Segmentation", "Anomaly Detection", "LLMs & RAG", "Grad-CAM", "SHAP"],
    imaging: ["MONAI", "DICOM", "3D MRI", "PET", "ADNI", "Chest X-ray", "Mammography (MIAS)", "OpenCV", "EasyOCR", "Tesseract", "NLTK", "TextBlob", "Named Entity Recognition"],
    databases: ["MySQL", "SQL", "MongoDB", "Cassandra"],
    cloud: ["Microsoft Azure", "AWS", "Azure Kubernetes Service", "REST APIs", "Microservices", "Kafka"],
    embedded: ["FPGA", "STM32", "Arduino", "BeagleBone Black", "Raspberry Pi 4", "Google Coral Edge TPU", "8051", "PIC", "Zigbee / GPS / GSM / MEMS", "RTOS"],
    mlops: ["Docker", "Kubernetes", "MLflow", "GitHub Actions", "Azure DevOps", "Jenkins", "Git", "Prometheus", "Grafana", "New Relic", "Jira", "ServiceNow"]
  };
  toolkitData.all = [...new Set(Object.values(toolkitData).flat())];
  const labels = { all: "All", programming: "Programming", ml: "ML / DL", imaging: "Imaging & Data", databases: "Databases", cloud: "Cloud", embedded: "Embedded", mlops: "MLOps" };
  const buttons = $$(".toolkit-filter-btn");
  const items = $("#toolkit-items");
  const current = $("#toolkit-current");
  function renderToolkit(key) {
    if (!items) return;
    current.textContent = labels[key];
    items.innerHTML = toolkitData[key].map(item => `<span>${item}</span>`).join("");
  }
  buttons.forEach(btn => btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.toggle("active", b === btn));
    renderToolkit(btn.dataset.toolkit);
  }));
  renderToolkit("ml");

  const emailBtn = $(".email-reveal-btn");
  const email = $("#contactEmail");
  if (emailBtn && email) emailBtn.addEventListener("click", () => {
    const show = email.hasAttribute("hidden");
    if (show) email.removeAttribute("hidden"); else email.setAttribute("hidden", "");
    emailBtn.setAttribute("aria-expanded", String(show));
  });
});

/* ---------- Background parallax ---------- */
(() => {
  let tx = 0, ty = 0, cx = 0, cy = 0, st = 0, sc = 0;
  window.addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - .5) * 18; ty = (e.clientY / innerHeight - .5) * 12; }, { passive: true });
  window.addEventListener("scroll", () => { st = scrollY; }, { passive: true });
  function parallax() {
    if (document.body.classList.contains("reduce-motion")) { canvas.style.transform = "none"; requestAnimationFrame(parallax); return; }
    cx += (tx - cx) * .035; cy += (ty - cy) * .035; sc += (st - sc) * .045;
    const depth = Math.min(sc * .018, 24);
    canvas.style.transform = `translate3d(${cx * .12}px,${cy * .12 - depth * .18}px,0)`;
    requestAnimationFrame(parallax);
  }
  parallax();
})();
