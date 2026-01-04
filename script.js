// ====== THEME ======
const themeBtn = document.getElementById("themeBtn");
const themeIcon = document.getElementById("themeIcon");

function setTheme(mode){
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("theme", mode);
  themeIcon.textContent = mode === "light" ? "☀️" : "🌙";
}
setTheme(localStorage.getItem("theme") || "dark");

themeBtn.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  setTheme(cur === "dark" ? "light" : "dark");
});

// ====== BUBBLES ======
const bubbles = document.getElementById("bubbles");
function rand(min,max){ return Math.random() * (max-min) + min; }

for(let i=0; i<18; i++){
  const b = document.createElement("div");
  b.className = "bubble";
  b.style.left = rand(0, 100) + "vw";
  b.style.animationDuration = rand(10, 22) + "s";
  b.style.animationDelay = rand(-20, 0) + "s";
  b.style.opacity = rand(0.35, 0.75);
  b.style.transform = `scale(${rand(0.8, 2.4)})`;
  bubbles.appendChild(b);
}

// ====== REVEAL ======
const reveals = [...document.querySelectorAll(".reveal")];
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add("show"); });
},{threshold: .12});
reveals.forEach(el => io.observe(el));

// ====== ACTIVE NAV ======
const navLinks = [...document.querySelectorAll("#navLinks .chip")]
  .filter(a => a.getAttribute("href").startsWith("#"));

const sections = navLinks.map(a => document.querySelector(a.getAttribute("href")));

const ioNav = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navLinks.forEach(n=>n.classList.remove("active"));
      const id = "#" + e.target.id;
      const active = navLinks.find(a => a.getAttribute("href") === id);
      if(active) active.classList.add("active");
    }
  });
},{threshold:.55});
sections.forEach(s => s && ioNav.observe(s));

// ====== TYPING (like readme typing vibe, but native JS) ======
const typedEl = document.getElementById("typedText");
const lines = [
  "Data Analyst",
  "UI/UX Designer",
  "Engineering Enthusiast",
  "Matcha Lover 🍵",
  "Matcha-Powered Traveler ✈️"
];

let iLine = 0, iChar = 0, deleting = false;

function tick(){
  const current = lines[iLine];
  if(!deleting){
    iChar++;
    typedEl.textContent = current.slice(0, iChar);
    if(iChar >= current.length){
      deleting = true;
      setTimeout(tick, 900);
      return;
    }
  } else {
    iChar--;
    typedEl.textContent = current.slice(0, iChar);
    if(iChar <= 0){
      deleting = false;
      iLine = (iLine + 1) % lines.length;
    }
  }
  setTimeout(tick, deleting ? 35 : 55);
}
tick();

// ====== COPY EMAIL ======
const copyEmailBtn = document.getElementById("copyEmailBtn");
const email = "saffasn03@gmail.com";

copyEmailBtn.addEventListener("click", async ()=>{
  try{
    await navigator.clipboard.writeText(email);
    copyEmailBtn.textContent = "✅ Copied!";
    setTimeout(()=> copyEmailBtn.textContent = "🍵 Copy Email", 1100);
  }catch{
    alert("Gagal copy otomatis. Silakan copy manual: " + email);
  }
});

// ====== PROJECTS ======
const projects = [
  {
    title: "Personal Portfolio (Figma)",
    type: "UI Design",
    year: "2025",
    desc: "A clean and modern personal portfolio interface focused on readability and soft visual hierarchy.",
    bullets: [
      "Typography scale for calm readability",
      "Soft green + latte highlights",
      "Component system (button/card/badge)"
    ],
    tags: ["figma", "ui", "portfolio"],
    links: [{label:"Figma", href:"https://www.figma.com/proto/WsMxZYGUBJ2GOoWQel41Xj/Untitled?page-id=0%3A1&node-id=1-41&p=f&viewport=55%2C135%2C0.1&t=GlYCdkph9gMKz5fl-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A41"}]
  },

  {
    title: "Registration Page Design",
    type: "UI Design",
    year: "2025",
    desc: "Registration page with clarity, easy scanning, and a soft palette for prospective students.",
    bullets: [
      "Form hierarchy + error states",
      "Accessible contrast & spacing",
      "Mobile-first layout"
    ],
    tags: ["figma", "form", "ux"],
    links: [{label:"Figma", href:"https://www.figma.com/proto/hZ5LlkDKUS22IRFBr7BbLA/registraion?page-id=0%3A1&node-id=46-2439&p=f&viewport=438%2C297%2C0.29&t=UlaEJto55Ao8olyp-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=46%3A2439&show-proto-sidebar=1"}]
  },

  {
    title: "simontok.app (Internship)",
    type: "Website • Internship",
    year: "2024",
    desc: "Internal workflow web app with simple and intuitive interface for daily tasks.",
    bullets: [
      "Clean dashboard layout",
      "Reusable components in vanilla JS",
      "Focus on user flow & speed"
    ],
    tags: ["html", "css", "js", "internship"],
    links: [{label:"GitHub", href:"https://github.com/saffasn/simontok_app"}]
  },

  {
    title: "NordJacket Store (Practice)",
    type: "Frontend",
    year: "2024",
    desc: "Minimal jacket store interface with structured product cards and realistic e-commerce layout.",
    bullets: [
      "Card grid + filter UI",
      "Product detail modal",
      "Responsive layout"
    ],
    tags: ["ecommerce", "frontend", "ui"],
    links: [{label:"Demo", href:"https://saffasn.github.io/nordjacket-store/"}]
  },

  {
    title: "Old Market (Course Project)",
    type: "E-Commerce Concept",
    year: "2024",
    desc: "E-commerce concept focusing on clean layouts, browsing experience, and consistent checkout flow.",
    bullets: [
      "Home → product list → detail",
      "Cart + checkout steps",
      "Consistent design language"
    ],
    tags: ["figma", "webapp", "ux"],
    links: [{label:"Figma", href:"https://www.figma.com/design/T6j4u52x0Hpzk6uXfq26I4/Rekayasa-Prangkat-Lunak?node-id=24-2&p=f&t=WFFAO2EQizNeqQRb-0"}]
  },

  {
    title: "StoreApp (Mobile UI)",
    type: "Mobile UI",
    year: "2024",
    desc: "Mobile shopping experience covering product detail, checkout, and payment flows.",
    bullets: [
      "Mobile UI components",
      "Checkout flow & payment states",
      "Micro-interactions guidance"
    ],
    tags: ["mobile", "figma", "checkout"],
    links: [{label:"Figma", href:"https://www.figma.com/design/R37LNDXXkYwhgha0xUtm2i/Untitled?node-id=0-1&t=ZrERqujWyP76kkz2-1"}]
  }
];

// Filter + search
const grid = document.getElementById("projectGrid");
const search = document.getElementById("search");
const filtersEl = document.getElementById("filters");

const allTypes = ["All", ...Array.from(new Set(projects.map(p => p.type)))];
let activeType = "All";
let query = "";

function renderFilters(){
  filtersEl.innerHTML = "";
  allTypes.forEach(t=>{
    const b = document.createElement("button");
    b.className = "btn";
    b.textContent = t;
    if(t === activeType) b.classList.add("btn-primary");
    b.onclick = ()=>{
      activeType = t;
      renderFilters();
      renderProjects();
    };
    filtersEl.appendChild(b);
  });
}

function renderProjects(){
  const q = query.trim().toLowerCase();
  const filtered = projects.filter(p=>{
    const matchesType = activeType === "All" || p.type === activeType;
    const hay = (p.title + " " + p.desc + " " + p.tags.join(" ")).toLowerCase();
    const matchesQuery = !q || hay.includes(q);
    return matchesType && matchesQuery;
  });

  grid.innerHTML = "";
  filtered.forEach(p=>{
    const card = document.createElement("div");
    card.className = "project";
    card.innerHTML = `
      <div class="p-top">
        <div class="p-badge">${p.type}</div>
        <div class="p-badge">${p.year}</div>
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="tagrow">
        ${p.tags.slice(0,4).map(t=>`<span class="tag">#${t}</span>`).join("")}
      </div>
    `;
    card.addEventListener("click", ()=> openModal(p));
    grid.appendChild(card);
  });

  if(filtered.length === 0){
    const empty = document.createElement("div");
    empty.className = "card pad";
    empty.innerHTML = `
      <h3 style="margin:0 0 6px;">No projects found 🍵</h3>
      <p class="muted" style="margin:0;">Coba ganti kata kunci atau pilih filter lain.</p>
    `;
    grid.appendChild(empty);
  }
}

search.addEventListener("input", (e)=>{
  query = e.target.value;
  renderProjects();
});

renderFilters();
renderProjects();

// ====== MODAL ======
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const mTitle = document.getElementById("mTitle");
const mMeta  = document.getElementById("mMeta");
const mDesc  = document.getElementById("mDesc");
const mBullets = document.getElementById("mBullets");
const mLinks = document.getElementById("mLinks");

function openModal(p){
  mTitle.textContent = p.title;
  mMeta.textContent = `${p.type} • ${p.year} • tags: ${p.tags.join(", ")}`;
  mDesc.textContent = p.desc;

  mBullets.innerHTML = "";
  (p.bullets || []).forEach(x=>{
    const li = document.createElement("li");
    li.textContent = x;
    mBullets.appendChild(li);
  });

  mLinks.innerHTML = "";
  (p.links || []).forEach(l=>{
    const a = document.createElement("a");
    a.className = "btn btn-primary";
    a.href = l.href;
    a.target = l.href.startsWith("http") ? "_blank" : "_self";
    a.rel = "noreferrer";
    a.textContent = l.label + " →";
    mLinks.appendChild(a);
  });

  modal.classList.add("show");
}

function close(){ modal.classList.remove("show"); }
closeModal.addEventListener("click", close);
modal.addEventListener("click", (e)=>{ if(e.target === modal) close(); });
document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") close(); });

// ====== SKILLS ======
const skills = [
  { name: "PHP", stars: 3 },
  { name: "MySQL", stars: 4 },
  { name: "Python", stars: 4 },
  { name: "PostgreSQL", stars: 4 },
  { name: "Java", stars: 3 },
  { name: "Figma", stars: 4 },
  { name: "Excel", stars: 4 },
];

const skillList = document.getElementById("skillList");
skillList.innerHTML = skills.map(s=>{
  const full = "★★★★★".slice(0, s.stars);
  const empty = "☆☆☆☆☆".slice(0, 5 - s.stars);
  return `
    <div class="skill">
      <strong>${s.name}</strong>
      <span class="stars" aria-label="${s.stars} out of 5">${full}${empty}</span>
    </div>
  `;
}).join("");

// ====== CONTACT FORM -> mailto ======
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e)=>{
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const msg = document.getElementById("fMsg").value.trim();

  const subject = encodeURIComponent(`Hello Saffa — from ${name}`);
  const body = encodeURIComponent(msg + "\n\n— " + name);

  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});

// ====== YEAR ======
document.getElementById("year").textContent = new Date().getFullYear();
