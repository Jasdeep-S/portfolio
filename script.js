// Portfolio site
// Pages, the contact terminal, the night/day sky and the moon/sun switch.

const MY_EMAIL = "jsidhu1827@gmail.com";

// shows at the bottom of every page, change it whenever you update the site
const LAST_EDITED = "Dec 2026";


/* ================= content ================= */

// github can be "" if there's no repo yet (the button greys out)
// year can be "" to hide it
const projects = [
  {
    name: "fpl-assistant",
    description: "fantasy premier league assistant with an AI chatbot built in.",
    github: "https://github.com/Jasdeep-S/fpl-assistant",
    year: "2026",
  },
  {
    name: "pickup-football",
    description: "find pickup football games near you and get on the pitch. (wip)",
    github: "https://github.com/Jasdeep-S/pickup-football",
    year: "2026",
  },
  {
    name: "portfolio-site",
    description: "the site you're on: a portfolio that contains everything I'm working on.",
    github: "https://github.com/Jasdeep-S/portfolio",
    year: "2025",
  },
  {
    name: "around-the-world",
    description: "browse countries from the REST Countries API.",
    github: "https://github.com/Jasdeep-S/AroundTheWorld",
    year: "2023",
  },
];

// id has to be unique, it's used by the Learn More button
const experience = [
  {
    id: "data-engineer",
    title: "Data Engineer",
    where: "Toronto Parking Authority",
    dates: "Jun 2025 -> Dec 2025",
    bullets: [
      "Migrated on-prem SQL Server data to Microsoft Fabric, validating row counts and reconciling records",
      "Built PySpark ETL pipelines across Bronze, Silver and Gold layers feeding Power BI",
      "Wrote an Azure Automation runbook that scales Fabric capacity on schedule, cutting cloud costs ~30%",
      "Developed T-SQL queries and SSIS packages for large-scale data integration",
      "Built Python REST API ingestion services using Azure-managed API keys",
    ],
  },
  {
    id: "it-trainee",
    title: "IT Trainee",
    where: "City of Toronto (Toronto Water)",
    dates: "Jan 2024 -> Aug 2024",
    bullets: [
      "Built a Visual Basic app using an internal API to remotely rotate passwords and monitor security across 600+ logic controllers, replacing manual site visits",
      "Designed a normalized MySQL schema tracking IP, location, security status and last password change per controller",
      "Ran user acceptance testing with lead system integrators and stakeholders before deployment, resolving issues and verifying compatibility",
      "Automated recurring admin tasks across 9 servers with batch scripts",
    ],
  },
  {
    id: "education",
    title: "BSc in Computer Science",
    where: "Toronto Metropolitan University",
    dates: "2021 -> 2026",
    note: "CGPA: 3.70/4.33",
    bullets: [
      "Relevant courses: Data Structures &amp; Algorithms, Discrete Structures, Software Engineering, Operating Systems",
      "Achievements: Faculty of Science Dean’s List, Entrance Scholarship, Graduated with Distinction",
    ],
  },
];


/* ================= html builders ================= */

function githubButton(url) {
  if (!url) {
    return `<span class="btn off"><span>[</span> GitHub <span>]</span></span>`;
  }
  return `<a class="btn" href="${url}" target="_blank" rel="noopener"><span>[</span> GitHub <span>]</span></a>`;
}

function projectHtml(project) {
  const year = project.year ? ` <span class="year">- ${project.year}</span>` : "";

  return `
    <div class="item">
      <b>${project.name}</b>${year}<br>
      <span class="desc">${project.description}</span>
      <div class="links">${githubButton(project.github)}</div>
    </div>`;
}

// the [ Learn More ] button plus the bullets it opens
function learnMoreHtml(id, bullets) {
  const items = bullets.map(text => `<li>${text}</li>`).join("");

  return `
    <div class="links">
      <button type="button" class="btn toggle" aria-expanded="false" aria-controls="${id}"><span>[</span> <em class="label">Learn More</em> <span>]</span></button>
    </div>
    <div class="more" id="${id}">
      <div class="more-inner"><ul class="bullets">${items}</ul></div>
    </div>`;
}

function experienceHtml(job) {
  const note = job.note ? `<br><span class="desc">${job.note}</span>` : "";

  return `
    <div class="item">
      <b>${job.title}</b> @ ${job.where} <span class="year">- ${job.dates}</span>${note}
      ${learnMoreHtml(job.id, job.bullets)}
    </div>`;
}

// heading like  > ./projects/   (big arrow, small gray path)
function heading(path) {
  return `<h2>&gt; <span class="path">${path}</span></h2>`;
}


/* ================= pages ================= */

const pages = {
  home() {
    return `
      ${heading("~")}
      <h2 class="name">Jasdeep-Sidhu.</h2>
      <p>Computer Science Grad @ Toronto Metropolitan University.<br>Prev @ Toronto Parking Authority, @ City of Toronto.</p>
      <p class="dim">Everything I'm building, learning &amp; exploring. 🚀</p>`;
  },

  experience() {
    return `
      ${heading("./experience/")}
      ${experience.map(experienceHtml).join("")}
      `;
  },

  projects() {
    return `
      ${heading("./projects/")}
      ${projects.map(projectHtml).join("")}`;
  },

  contact() {
    return `
      ${heading("./contact")}
      <div class="terminal" id="terminal">
        <div id="terminal-output" role="log" aria-live="polite"></div>
        <div class="terminal-row">
          <span id="terminal-prompt"></span>
          <input id="terminal-input" type="text" maxlength="500" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal input">
        </div>
      </div>
      <p>${MY_EMAIL}<br>https://www.linkedin.com/in/jasdeepsidhu8<br>https://github.com/Jasdeep-S</p>
      <p class="dim">Toronto, Ontario.</p>`;
  },
};


/* ================= showing a page ================= */

function showPage() {
  const hash = location.hash.slice(1);
  const name = Object.keys(pages).includes(hash) ? hash : "home";

  document.getElementById("view").innerHTML =
    pages[name]() + `<div class="last-edited">last-edited // ${LAST_EDITED}<span class="cursor"></span></div>`;

  if (name === "contact") {
    setupTerminal();
  }
  setupLearnMore();
  markCurrentNavLink(name);
}

function markCurrentNavLink(name) {
  document.querySelectorAll("nav a").forEach(link => {
    if (link.dataset.page === name) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function setupLearnMore() {
  document.querySelectorAll(".toggle").forEach(button => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const isOpen = panel.classList.toggle("open");

      button.setAttribute("aria-expanded", isOpen);
      button.querySelector(".label").textContent = isOpen ? "Show Less" : "Learn More";
    });
  });
}

window.addEventListener("hashchange", showPage);


/* ================= contact terminal ================= */

// It can't send email by itself (no server), so at the end it opens
// the visitor's email app with the message already filled in.

function setupTerminal() {
  const box = document.getElementById("terminal");
  const output = document.getElementById("terminal-output");
  const input = document.getElementById("terminal-input");
  const prompt = document.getElementById("terminal-prompt");

  const questions = ["name:", "email:", "message:", "send? (y/n):"];
  let step = 0;
  let finished = false;
  let answers = {};

  function print(text, className) {
    const line = document.createElement("div");
    if (className) line.className = className;
    line.textContent = text;
    output.append(line);
  }

  function ask() {
    prompt.textContent = questions[step] + " ";
    input.value = "";
  }

  function restart(firstTime) {
    output.textContent = "";
    step = 0;
    finished = false;
    answers = {};

    print("jasdeep@portfolio:~$ ./contact", "dim");
    print("Send me a message. It opens in your email app.");
    print('Type "cancel" at any time to start over.', "dim");
    if (firstTime) print("(click here and start typing)", "dim");
    print("");
    ask();
  }

  function sendEmail() {
    const subject = "Message from " + answers.name + " via your portfolio";
    const body = answers.message + "\n\n" + answers.name + " (" + answers.email + ")";

    print("opening your email app...");
    location.href = "mailto:" + MY_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
    print("if nothing opened, email me directly: " + MY_EMAIL, "dim");
    print("");

    finished = true;
    prompt.textContent = "$ ";
    input.value = "";
    print('type "again" to write another message.', "dim");
  }

  function handleEnter() {
    const typed = input.value.trim();
    const lower = typed.toLowerCase();

    print(prompt.textContent + typed);
    input.value = "";

    // after sending, only a couple of commands work
    if (finished) {
      if (lower === "again") restart();
      else if (lower === "help") print("commands: again, help", "dim");
      else if (typed) print("command not found: " + typed, "dim");
      return;
    }

    if (lower === "cancel") {
      print("cancelled.", "dim");
      print("");
      restart();
      return;
    }

    if (step === 0) {
      if (!typed) return print("name can't be empty.", "dim");
      answers.name = typed;
      step = 1;
    } else if (step === 1) {
      if (!/^\S+@\S+\.\S+$/.test(typed)) return print("that doesn't look like an email address.", "dim");
      answers.email = typed;
      step = 2;
    } else if (step === 2) {
      if (!typed) return print("message can't be empty.", "dim");
      answers.message = typed;
      step = 3;
      print("");
      print("to:   " + MY_EMAIL, "dim");
      print("from: " + answers.name + " <" + answers.email + ">", "dim");
      print("");
    } else {
      if (lower === "y" || lower === "yes") return sendEmail();
      if (lower === "n" || lower === "no") {
        print("cancelled.", "dim");
        print("");
        return restart();
      }
      return print("type y or n.", "dim");
    }

    ask();
  }

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") handleEnter();
  });
  box.addEventListener("click", () => input.focus());

  restart(true);
}


/* ================= sky: stars at night, clouds and birds by day ================= */

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const starCanvas = document.getElementById("stars");
const starCtx = starCanvas.getContext("2d");
const dayCanvas = document.getElementById("day");
const dayCtx = dayCanvas.getContext("2d");

let width = 0;
let height = 0;
let lastFrame = 0;

let stars = [];
let shootingStar = null;
let nextShootingStar = 3500; // ms since the page loaded

let clouds = [];
let flock = null;
let nextFlock = 9000;

// each cloud is a few circles: [x offset, radius]
const CLOUD_PUFFS = [[0, 20], [26, 32], [56, 40], [88, 34], [118, 26], [142, 18]];

function random(min, max) {
  return min + Math.random() * (max - min);
}


/* ----- setup ----- */

function makeStars() {
  const count = Math.round(width * height / 7000);

  stars = Array.from({ length: count }, () => ({
    x: random(0, width),
    y: random(0, height),
    radius: random(0.3, 1.4),
    alpha: random(0.45, 0.95),
    twinkleSpeed: random(0.5, 2.5),
    twinklePhase: random(0, 6.28),
  }));
}

function makeClouds() {
  const count = Math.max(5, Math.round(width / 150));

  clouds = Array.from({ length: count }, () => ({
    x: random(-150, width + 150),
    y: height * random(0.06, 0.66),
    scale: random(0.6, 1.5),
    speed: random(6, 20),
    alpha: random(0.28, 0.5),
  }));
}

function resizeSky() {
  const ratio = window.devicePixelRatio || 1;
  const newWidth = window.innerWidth;
  const newHeight = window.innerHeight;

  // phones fire resize when the address bar hides, no need to redo everything for that
  if (newWidth === width && Math.abs(newHeight - height) < 120) return;
  width = newWidth;
  height = newHeight;

  for (const canvas of [starCanvas, dayCanvas]) {
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.getContext("2d").setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  makeStars();
  makeClouds();
  drawStars(0);
  drawDay(0, 0);
}


/* ----- night ----- */

function drawStars(time) {
  starCtx.clearRect(0, 0, width, height);
  starCtx.fillStyle = "#ffffff";

  for (const star of stars) {
    const twinkle = 0.65 + 0.35 * Math.sin(time / 1000 * star.twinkleSpeed + star.twinklePhase);
    starCtx.globalAlpha = reduceMotion ? star.alpha : star.alpha * twinkle;
    starCtx.beginPath();
    starCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    starCtx.fill();
  }

  if (shootingStar) {
    const tailX = shootingStar.x - shootingStar.vx * 0.12;
    const tailY = shootingStar.y - shootingStar.vy * 0.12;
    const trail = starCtx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
    trail.addColorStop(0, "rgba(255, 255, 255, " + shootingStar.alpha + ")");
    trail.addColorStop(1, "rgba(255, 255, 255, 0)");

    starCtx.globalAlpha = 1;
    starCtx.strokeStyle = trail;
    starCtx.lineWidth = 1.6;
    starCtx.lineCap = "round";
    starCtx.beginPath();
    starCtx.moveTo(shootingStar.x, shootingStar.y);
    starCtx.lineTo(tailX, tailY);
    starCtx.stroke();
  }
}

function updateShootingStar(dt, time) {
  // start a new one every so often
  if (!shootingStar && time > nextShootingStar) {
    const direction = Math.random() < 0.5 ? 1 : -1;
    const speed = random(650, 900);
    const angle = random(0.35, 0.6);

    shootingStar = {
      x: direction > 0 ? random(0, width * 0.6) : random(width * 0.4, width),
      y: random(0, height * 0.45),
      vx: direction * speed * Math.cos(angle),
      vy: speed * Math.sin(angle),
      alpha: 0.95,
      age: 0,
    };
  }

  if (!shootingStar) return;

  shootingStar.x += shootingStar.vx * dt;
  shootingStar.y += shootingStar.vy * dt;
  shootingStar.age += dt;
  shootingStar.alpha = Math.max(0, 0.95 * (1 - shootingStar.age / 1.1));

  const offScreen = shootingStar.x < -100 || shootingStar.x > width + 100 || shootingStar.y > height + 100;
  if (shootingStar.age > 1.1 || offScreen) {
    shootingStar = null;
    nextShootingStar = time + random(5000, 14000);
  }
}


/* ----- day ----- */

function drawCloud(cloud) {
  dayCtx.save();
  dayCtx.globalAlpha = cloud.alpha;
  dayCtx.fillStyle = "#fff";

  // clip everything below the cloud's baseline so the bottom is flat
  dayCtx.beginPath();
  dayCtx.rect(cloud.x - 30 * cloud.scale, cloud.y - 80 * cloud.scale, 260 * cloud.scale, 80 * cloud.scale);
  dayCtx.clip();

  dayCtx.beginPath();
  for (const [offset, radius] of CLOUD_PUFFS) {
    const centerX = cloud.x + offset * cloud.scale;
    dayCtx.moveTo(centerX + radius * cloud.scale, cloud.y);
    dayCtx.arc(centerX, cloud.y, radius * cloud.scale, 0, Math.PI * 2);
  }
  dayCtx.fill();
  dayCtx.restore();
}

function drawBird(x, y, flap, size) {
  dayCtx.beginPath();
  dayCtx.moveTo(x - 7 * size, y + flap);
  dayCtx.quadraticCurveTo(x - 3 * size, y - 4 * size + flap * 0.3, x, y);
  dayCtx.quadraticCurveTo(x + 3 * size, y - 4 * size + flap * 0.3, x + 7 * size, y + flap);
  dayCtx.stroke();
}

function drawDay(dt, time) {
  dayCtx.clearRect(0, 0, width, height);

  for (const cloud of clouds) {
    if (!reduceMotion) cloud.x += cloud.speed * dt;
    if (cloud.x > width + 40) cloud.x = -190 * cloud.scale; // wrap around
    drawCloud(cloud);
  }

  if (flock && !reduceMotion) {
    dayCtx.strokeStyle = "#3b3f44";
    dayCtx.lineWidth = 1.4;
    dayCtx.lineCap = "round";
    dayCtx.globalAlpha = 0.75;

    for (const bird of flock.birds) {
      const x = flock.x + bird.offsetX * flock.direction;
      const y = flock.y + bird.offsetY;
      const flap = Math.sin(time / 1000 * 9 + bird.phase) * 4;
      drawBird(x, y, flap, bird.size);
    }
  }
}

function updateFlock(dt, time) {
  // every now and then a few birds fly across in a V
  if (!flock && time > nextFlock) {
    const direction = Math.random() < 0.5 ? 1 : -1;
    const birdCount = 3 + Math.floor(Math.random() * 3);

    flock = {
      direction: direction,
      x: direction > 0 ? -60 : width + 60,
      y: height * random(0.08, 0.38),
      speed: random(80, 120),
      birds: Array.from({ length: birdCount }, (_, i) => {
        const row = Math.ceil(i / 2);
        return {
          offsetX: -row * 18,
          offsetY: (i % 2 ? 1 : -1) * row * 9,
          size: random(0.9, 1.2),
          phase: random(0, 6),
        };
      }),
    };
  }

  if (!flock) return;

  flock.x += flock.direction * flock.speed * dt;
  if (flock.x < -120 || flock.x > width + 120) {
    flock = null;
    nextFlock = time + random(12000, 27000);
  }
}


/* ----- animation loop ----- */

function animate(time) {
  const dt = Math.min(0.05, (time - lastFrame) / 1000);
  lastFrame = time;

  if (document.documentElement.dataset.theme === "light") {
    shootingStar = null;
    updateFlock(dt, time);
    drawDay(dt, time);
  } else {
    updateShootingStar(dt, time);
    drawStars(time);
  }

  requestAnimationFrame(animate);
}

resizeSky();
window.addEventListener("resize", resizeSky);
if (!reduceMotion) requestAnimationFrame(animate);


/* ================= moon / sun switch ================= */

const themeButton = document.getElementById("theme-toggle");

function setTheme(theme, save) {
  const isDay = theme === "light";

  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", isDay);
  themeButton.setAttribute("aria-label", isDay ? "Switch to night" : "Switch to day");
  themeButton.title = isDay ? "Switch to night" : "Switch to day";

  if (save) {
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      
    }
  }
}

themeButton.addEventListener("click", () => {
  const isDay = document.documentElement.dataset.theme === "light";
  setTheme(isDay ? "dark" : "light", true);
});

// remember the choice from last time (always starts dark otherwise)
try {
  if (localStorage.getItem("theme") === "light") setTheme("light", false);
} catch (e) {
  // ignore
}


/* ================= go ================= */

showPage();