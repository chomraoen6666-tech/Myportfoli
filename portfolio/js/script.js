const CONFIG = {
  cv: "assets/cv/mycv.png",
  email: "",
  github: "",
};

// Skill levels (0-100) are placeholders: set them honestly.
const skills = {
  Frontend: {
    HTML5: 80,
    CSS3: 75,
    JavaScript: 70,
    "React.js": 60,
    Bootstrap: 65,
    "Tailwind CSS": 65,
  },
  Programming: { Java: 65, C: 60, "C++": 60, "C#": 55 },
  Database: { MySQL: 55 },
  Tools: {
    Git: 65,
    GitHub: 70,
    "VS Code": 80,
    NetBeans: 65,
    "Visual Studio": 60,
  },
};

const skillIcons = {
  Frontend: "fa-solid fa-laptop-code",
  Programming: "fa-solid fa-code",
  Database: "fa-solid fa-database",
  Tools: "fa-solid fa-screwdriver-wrench",
};

const skillImages = {
  HTML5: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS3: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "React.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  Bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  C: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  "C++": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  "C#": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  NetBeans: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netbeans/netbeans-original.svg",
  "Visual Studio": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-original.svg",
};

const skillFallbackIcons = {
  HTML5: "fa-brands fa-html5",
  CSS3: "fa-brands fa-css3-alt",
  JavaScript: "fa-brands fa-js",
  "React.js": "fa-brands fa-react",
  Bootstrap: "fa-brands fa-bootstrap",
  "Tailwind CSS": "fa-solid fa-wind",
  Java: "fa-brands fa-java",
  C: "fa-solid fa-c",
  "C++": "fa-solid fa-code",
  "C#": "fa-solid fa-hashtag",
  MySQL: "fa-solid fa-database",
  Git: "fa-brands fa-git-alt",
  GitHub: "fa-brands fa-github",
  "VS Code": "fa-solid fa-file-code",
  NetBeans: "fa-solid fa-cube",
  "Visual Studio": "fa-solid fa-window-maximize",
};

// Example projects: replace with yours. image: "assets/images/shop.jpg"
const projects = [
  {
    title: "AURA - Online Clothing Store",
    type: "E-commerce",
    text: "A modern fashion e-commerce website designed to provide an intuitive online shopping experience with a clean interface and responsive design.",
    tech: "React.js, CSS3, JavaScript",
    image: "assets/projects/aura.png",
    github: "",
    demo: "https://clothing-huzb.vercel.app/",
  },
  {
    title: "Personal Portfolio",
    type: "Web",
    text: "This responsive portfolio website.",
    tech: "HTML, CSS, JavaScript",
    image: "assets/projects/portfolio.png",
    github: "",
    demo: "https://webpage-nine-psi.vercel.app/",
  },
];

const services = [
  ["fa-globe", "Website Development", "Complete static websites from idea to launch."],
  ["fa-code", "Frontend Development", "Interactive pages with JavaScript and React."],
  ["fa-mobile-screen", "Responsive Web Design", "Layouts that work on phones, tablets and desktops."],
  ["fa-rocket", "Landing Page Design", "Focused pages with a clear call to action."],
  ["fa-pen-ruler", "UI Implementation", "Turning designs into clean HTML and CSS."],
];

// ===== 2. BUILD THE PAGE =====
const $ = (s) => document.querySelector(s);
const root = document.documentElement;
root.classList.add("js");

function toast(message) {
  $("#toast").textContent = message;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => ($("#toast").textContent = ""), 3000);
}

$("#skillGrid").innerHTML = Object.entries(skills)
  .map(
    ([group, list]) =>
      `<div class="card reveal skill-group"><i class="${skillIcons[group]}"></i><h3>${group}</h3>` +
      Object.entries(list)
        .map(([name, level]) => {
          const img = skillImages[name];
          const fallback = skillFallbackIcons[name] || "fa-solid fa-wrench";
          const badge = img
            ? `<img src="${img}" alt="${name}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('i'),{className:'${fallback}'}))">`
            : `<i class="${fallback}"></i>`;
          return `
            <div class="skill">
              <span class="skill-badge" aria-hidden="true">${badge}</span>
              <div class="skill-meta">
                <div class="skill-top"><span>${name}</span><small>${level}%</small></div>
                <div class="bar"><span style="--level:${level}%"></span></div>
              </div>
            </div>`;
        })
        .join("") +
      "</div>",
  )
  .join("");

const link = (url, label) =>
  url
    ? `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`
    : `<button class="btn" aria-disabled="true" data-missing="${label} link">${label}</button>`;

function showProjects(type) {
  $("#projectGrid").innerHTML = projects
    .filter((p) => type === "All" || p.type === type)
    .map(
      (p) =>
        `<article class="card"><div class="thumb">${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy">` : '<i class="fa-solid fa-code"></i>'}</div>
    <h3>${p.title}</h3><p>${p.text}</p><small>${p.tech}</small>
    <div class="row">${link(p.github, "GitHub")}${link(p.demo, "Live Demo")}</div></article>`,
    )
    .join("");
}

["All", ...new Set(projects.map((p) => p.type))].forEach((type, i) => {
  const button = document.createElement("button");
  button.className = i ? "btn" : "btn on";
  button.textContent = type;
  button.onclick = () => {
    document
      .querySelectorAll("#filters .btn")
      .forEach((b) => b.classList.toggle("on", b === button));
    showProjects(type);
  };
  $("#filters").append(button);
});
showProjects("All");

$("#serviceGrid").innerHTML = services
  .map(
    ([icon, title, text]) =>
      `<div class="card reveal"><i class="fa-solid ${icon}"></i><h3>${title}</h3><p>${text}</p></div>`,
  )
  .join("");

const socialHTML = ["github",]
  .map((name) => {
    const icon = `<i class="fa-brands fa-${name}"></i>`;
    return CONFIG[name]
      ? `<a href="${CONFIG[name]}" target="_blank" rel="noopener" aria-label="${name}">${icon}</a>`
      : `<a href="#contact" data-missing="${name} link" aria-label="${name}">${icon}</a>`;
  })
  .join("");
document.querySelectorAll(".socials").forEach((box) => (box.innerHTML = socialHTML));

document.addEventListener("click", (e) => {
  const item = e.target.closest("[data-missing]");
  if (item) {
    e.preventDefault();
    toast(`The ${item.dataset.missing} has not been added yet.`);
  }
});

$("#cv").onclick = () => {
  if (!CONFIG.cv) return toast("The CV has not been added yet.");
  const a = document.createElement("a");
  a.href = CONFIG.cv;
  a.download = "";
  a.click();
};

// ===== 3. INTERACTIONS =====
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const words = [
  "Frontend Developer",
  "Software Engineer",
  "Web Developer",
  "Problem Solver",
];
let word = 0,
  chars = 0,
  step = 1;
function type() {
  chars += step;
  $("#typed").textContent = words[word].slice(0, chars);
  let wait = step > 0 ? 90 : 45;
  if (chars === words[word].length) {
    step = -1;
    wait = 1500;
  } else if (chars === 0) {
    step = 1;
    word = (word + 1) % words.length;
  }
  setTimeout(type, wait);
}
if (!reduced) {
  $("#typed").textContent = "";
  type();
}

const stats = [
  [projects.length, "Example projects"],
  [
    Object.values(skills).reduce((n, g) => n + Object.keys(g).length, 0),
    "Technologies",
  ],
  [services.length, "Services"],
];
$("#stats").innerHTML = stats
  .map(
    ([n, label]) =>
      `<div class="reveal"><b data-count="${n}">${n}</b>${label}</div>`,
  )
  .join("");

function countUp(el) {
  let n = 0;
  const target = Number(el.dataset.count);
  const timer = setInterval(() => {
    el.textContent = ++n;
    if (n >= target) clearInterval(timer);
  }, 70);
}

const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("seen");
      const counter = entry.target.querySelector("[data-count]");
      if (counter && !reduced) countUp(counter);
      observer.unobserve(entry.target);
    }),
  { threshold: 0.15 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

function onScroll() {
  const max = root.scrollHeight - innerHeight;
  $("#progress").style.width = (max ? (scrollY / max) * 100 : 0) + "%";
  $("#nav").classList.toggle("scrolled", scrollY > 20);
  $("#top").classList.toggle("show", scrollY > 500);
  let current = "home";
  document.querySelectorAll("main section").forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight / 3) current = s.id;
  });
  if (current === "services") current = "education";
  if (max - scrollY < 5) current = "contact";
  document
    .querySelectorAll("#links a")
    .forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
  $("#links").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
$("#menu").onclick = () => setMenu(!$("#links").classList.contains("open"));
$("#links").onclick = () => setMenu(false);

try {
  if (localStorage.getItem("theme") === "light") root.classList.add("light");
} catch {}
$("#theme").onclick = () => {
  const light = root.classList.toggle("light");
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {}
};

$("#form").onsubmit = (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const status = $("#status");
  if (Object.values(data).some((v) => !v.trim()))
    return (status.textContent = "Please fill in all four fields.");
  if (!/^\S+@\S+\.\S+$/.test(data.email))
    return (status.textContent = "Please enter a valid email address.");
  if (!CONFIG.email)
    return (status.textContent =
      "The site owner has not added an email address yet.");
  const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Opening your email app. Press send there to finish.";
};

$("#year").textContent = new Date().getFullYear();