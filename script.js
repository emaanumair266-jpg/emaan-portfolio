const fallbackProfile = {
  name: "Emaan Umair",
  title: "Student | Aspiring Web Developer",
  school: "Sadequain Academy",
  class: "10",
  introduction: "Hello! I am Emaan Umair, a Class 10 student at Sadequain Academy. I am passionate about technology, creativity, artificial intelligence and learning new skills.",
  about: "I am a motivated, creative and enthusiastic student who enjoys exploring technology and discovering new ideas. I am interested in computers, website development and artificial intelligence. I believe in continuous learning, improving my abilities and working towards my goals.",
  education: [{ school: "Sadequain Academy", qualification: "Currently studying in Class 10" }],
  skills: ["Communication", "Creative Thinking", "Problem Solving", "Teamwork", "Time Management", "Digital Literacy", "Basic Computer Skills", "HTML", "CSS", "JavaScript", "JSON", "Learning AI Tools"],
  interests: ["Artificial Intelligence", "Technology", "Website Designing", "Computer Science", "Creative Projects", "Learning New Skills", "Software Development", "Personal Development"],
  hobbies: ["Exploring Technology", "Learning New Things", "Creative Thinking", "Working on Digital Projects", "Discovering New Ideas"],
  projects: [
    { name: "Personal AI Digital Twin Website", description: "Developing a personal AI Digital Twin website to represent my digital identity, personality, education, skills, interests and future goals.", technologies: ["HTML", "CSS", "JavaScript", "JSON"], status: "In Progress" },
    { name: "Personal Portfolio Website", description: "Creating a modern and responsive portfolio website to showcase my introduction, education, skills and personal projects.", technologies: ["HTML", "CSS", "JavaScript"], status: "In Progress" }
  ],
  experience: [
    { title: "Student and Technology Learner", description: "Developing knowledge of computers, web development and artificial intelligence through self-learning and educational activities." },
    { title: "Personal Portfolio Development", description: "Working on a personal AI Digital Twin website using HTML, CSS, JavaScript and JSON to present my education, skills, interests and career goals." },
    { title: "Problem Solving and Creative Learning", description: "Practising logical thinking, exploring new technologies, learning digital tools and developing creative solutions to different challenges." },
    { title: "AI Tools Exploration", description: "Exploring AI-powered coding assistants and learning how artificial intelligence can support creativity, programming and digital projects." }
  ],
  careerGoal: "My goal is to become a successful technology professional and develop expertise in artificial intelligence, web development and software engineering. I want to create innovative digital solutions, solve real-world problems and use technology to make a positive difference.",
  personalQualities: ["Hardworking", "Creative", "Curious", "Responsible", "Self-Motivated", "Adaptable", "Quick Learner", "Positive Attitude"],
  contact: { email: "emaanumair266@gmail.com", phone: "", github: "emaanumair266" }
};

let profile = fallbackProfile;

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
const initialTheme = savedTheme || systemTheme;

function applyTheme(theme, persist = false) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "light" ? "#f8f7ff" : "#090b1a");
  themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
  themeToggle.setAttribute("title", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
  themeToggle.dataset.theme = theme;
  if (persist) localStorage.setItem("portfolio-theme", theme);
}

applyTheme(initialTheme);
themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light", true);
});

const themeMedia = window.matchMedia("(prefers-color-scheme: light)");
themeMedia.addEventListener?.("change", event => {
  if (!localStorage.getItem("portfolio-theme")) applyTheme(event.matches ? "light" : "dark");
});

function typeProfession() {
  const target = document.getElementById("typedProfession");
  if (!target) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const profession = "Student | Aspiring Web Developer";
  if (reducedMotion) {
    target.textContent = profession;
    return;
  }
  let index = 0;
  const typeNext = () => {
    target.textContent = profession.slice(0, index++);
    if (index <= profession.length) window.setTimeout(typeNext, 70);
  };
  typeNext();
}

window.addEventListener("DOMContentLoaded", typeProfession);

async function loadProfile() {
  try {
    const response = await fetch("Data/proflie.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Profile could not be loaded");
    profile = await response.json();
  } catch (error) {
    console.warn("Using the built-in profile fallback:", error);
  }
  populateProfile();
}

function populateProfile() {
  document.title = `${profile.name} | Digital Twin Portfolio`;
  document.querySelector(".brand-name").textContent = profile.name;
  document.querySelector(".avatar > span").textContent = initials(profile.name);
  document.querySelector(".twin-avatar > span").textContent = initials(profile.name);
  document.querySelector(".chat-avatar").textContent = initials(profile.name);
  document.querySelector(".message-avatar").textContent = initials(profile.name);

  setText("heroRole", profile.title);
  setText("heroIntroduction", profile.introduction);
  setText("aboutText", profile.about);
  setText("careerGoal", profile.careerGoal);
  setText("schoolName", profile.school);
  setText("className", profile.education?.[0]?.qualification || `Currently studying in Class ${profile.class || "unknown"}`);
  setText("projectCount", String(profile.projects?.length || 0).padStart(2, "0"));
  setText("skillCount", String(profile.skills?.length || 0).padStart(2, "0"));
  setText("interestCount", String(profile.interests?.length || 0).padStart(2, "0"));
  setText("githubName", profile.contact?.github ? `@${profile.contact.github}` : "Not provided");

  const githubLink = document.querySelector("#githubLink");
  if (profile.contact?.github) githubLink.href = `https://github.com/${profile.contact.github}`;
  else githubLink.removeAttribute("href");

  const emailDetail = document.querySelector("#emailDetail strong");
  const emailLink = document.querySelector("#emailDetail");
  if (profile.contact?.email) {
    emailDetail.textContent = profile.contact.email;
    emailLink.href = `mailto:${profile.contact.email}`;
  } else {
    emailDetail.textContent = "Not provided";
    emailLink.removeAttribute("href");
  }

  renderTags("qualitiesList", profile.personalQualities);
  renderTags("hobbiesList", profile.hobbies);
  renderSkills();
  renderInterests();
  renderProjects();
  setupSuggestedQuestions();
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value || "This information has not been provided.";
}

function initials(name) {
  return name ? name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase() : "EU";
}

function renderTags(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  (items || []).forEach(item => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item;
    container.appendChild(tag);
  });
}

function skillIcon(skill) {
  const text = skill.toLowerCase();
  if (text.includes("html") || text.includes("css")) return "&lt;/&gt;";
  if (text.includes("javascript") || text.includes("json")) return "JS";
  if (text.includes("ai") || text.includes("learning")) return "✦";
  if (text.includes("communication") || text.includes("team")) return "◉";
  if (text.includes("problem")) return "⌁";
  if (text.includes("time") || text.includes("management")) return "◷";
  if (text.includes("creative")) return "✎";
  if (text.includes("computer") || text.includes("digital")) return "▦";
  return "◇";
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = "";
  (profile.skills || []).forEach((skill, index) => {
    const card = document.createElement("article");
    card.className = "skill-card reveal";
    card.innerHTML = `<div class="skill-icon">${skillIcon(skill)}</div><h3>${escapeHTML(skill)}</h3>`;
    grid.appendChild(card);
  });
  observeReveal();
}

function renderInterests() {
  const container = document.getElementById("interestChips");
  container.innerHTML = "";
  (profile.interests || []).forEach(item => {
    const chip = document.createElement("span");
    chip.className = "interest-chip";
    chip.textContent = item;
    container.appendChild(chip);
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";
  (profile.projects || []).forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    const code = index === 0 ? "AI" : "</>";
    card.innerHTML = `
      <div class="project-art"><div class="project-code"><span>${code}</span></div></div>
      <div class="project-body">
        <span class="project-status">${escapeHTML(project.status || "In Progress")}</span>
        <h3>${escapeHTML(project.name)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="project-tech">${(project.technologies || []).map(item => `<span>${escapeHTML(item)}</span>`).join("")}</div>
        <span class="project-link">Project in development ↗</span>
      </div>`;
    grid.appendChild(card);
  });
  observeReveal();
}

function escapeHTML(value) {
  const element = document.createElement("div");
  element.textContent = String(value ?? "");
  return element.innerHTML;
}

const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

function setupSuggestedQuestions() {
  const container = document.getElementById("suggestedQuestions");
  container.innerHTML = "";
  const questions = ["Who are you?", "What are your interests?", "What skills do you have?", "What projects have you created?", "What are your future goals?"];
  questions.forEach(question => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "suggestion";
    button.textContent = question;
    button.addEventListener("click", () => sendChat(question));
    container.appendChild(button);
  });
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;
  chatInput.value = "";
  sendChat(message);
});

function sendChat(message) {
  addChatMessage(message, "user");
  const typing = addTypingIndicator();
  chatMessages.scrollTop = chatMessages.scrollHeight;
  window.setTimeout(() => {
    typing.remove();
    addChatMessage(getTwinResponse(message), "ai");
  }, 650);
}

function addChatMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}-message`;
  if (sender === "ai") message.innerHTML = `<span class="message-avatar">${initials(profile.name)}</span>`;
  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  bubble.textContent = text;
  message.appendChild(bubble);
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTypingIndicator() {
  const typing = document.createElement("div");
  typing.className = "message ai-message";
  typing.innerHTML = `<span class="message-avatar">${initials(profile.name)}</span><div class="message-bubble typing"><i></i><i></i><i></i></div>`;
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return typing;
}

function getTwinResponse(message) {
  const text = message.toLowerCase();
  if (/who (are|is)|about you|introduce/.test(text)) {
    return `I am ${profile.name}'s digital twin. ${profile.introduction || "This introduction has not been provided."}`;
  }
  if (/interest|hobby|enjoy/.test(text)) {
    const interests = profile.interests?.length ? profile.interests.join(", ") : null;
    const hobbies = profile.hobbies?.length ? ` I enjoy ${profile.hobbies.join(", ").replace(/,([^,]*)$/, ", and$1")}.` : "";
    return interests ? `My interests include ${interests}.${hobbies}` : "Interests have not been provided in the profile information.";
  }
  if (/skill|good at|ability|abilities/.test(text)) {
    return profile.skills?.length ? `My profile lists these skills: ${profile.skills.join(", ")}.` : "Skills have not been provided in the profile information.";
  }
  if (/project|created|building|work/.test(text)) {
    if (!profile.projects?.length) return "No projects have been provided in the profile information.";
    return profile.projects.map(project => `${project.name}: ${project.description} Technologies: ${(project.technologies || []).join(", ") || "not provided"}. Status: ${project.status || "not provided"}.`).join(" ");
  }
  if (/goal|future|career|dream|aspire/.test(text)) {
    return profile.careerGoal || "Future goals have not been provided in the profile information.";
  }
  if (/education|school|class|study/.test(text)) {
    return `I am studying at ${profile.school || "a school that has not been provided"}${profile.class ? ` in Class ${profile.class}` : ""}. ${profile.education?.[0]?.qualification || "More education details have not been provided."}`;
  }
  if (/hello|hi|hey/.test(text)) return `Hello! I'm ${profile.name}'s local digital twin. What would you like to know?`;
  if (/thank/.test(text)) return "You're welcome! I can also share details about my education, interests, skills, projects or future goals.";
  if (/contact|email|github/.test(text)) {
    const parts = [];
    if (profile.contact?.email) parts.push(`Email: ${profile.contact.email}`);
    if (profile.contact?.github) parts.push(`GitHub: github.com/${profile.contact.github}`);
    return parts.length ? parts.join(". ") : "My contact information has not been provided yet.";
  }
  return "I don't have that specific information in Emaan's profile yet. You can ask me about my identity, interests, hobbies, skills, projects, education or future goals.";
}

document.getElementById("clearChat").addEventListener("click", () => {
  chatMessages.innerHTML = `<div class="message ai-message"><span class="message-avatar">${initials(profile.name)}</span><div class="message-bubble">Chat cleared. Hello again! What would you like to know about me?</div></div>`;
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const header = document.querySelector(".header");
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
  let current = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 140) current = section.id;
  });
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}, { passive: true });

const cursorGlow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", event => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
}, { passive: true });

let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach(element => revealObserver.observe(element));
}

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  let valid = true;
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const note = document.getElementById("formNote");

  if (!validateField(name, name.value.trim().length >= 2, "Please enter at least 2 characters.")) valid = false;
  if (!validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), "Please enter a valid email address.")) valid = false;
  if (!validateField(subject, subject.value.trim().length >= 3, "Please enter a subject of at least 3 characters.")) valid = false;
  if (!validateField(message, message.value.trim().length >= 10, "Please enter at least 10 characters.")) valid = false;

  if (valid) {
    note.textContent = "Success: your form is valid. This demo does not send or store messages without a configured email service.";
    note.style.color = "#62dda4";
  } else {
    note.textContent = "Please correct the highlighted fields and try again.";
    note.style.color = "#ff7187";
  }
});

function validateField(field, isValid, errorMessage) {
  const fieldWrap = field.closest(".field");
  const error = fieldWrap.querySelector(".error-text");
  fieldWrap.classList.toggle("invalid", !isValid);
  error.textContent = isValid ? "" : errorMessage;
  field.setAttribute("aria-invalid", String(!isValid));
  return isValid;
}

["name", "email", "subject", "message"].forEach(id => {
  document.getElementById(id).addEventListener("input", event => {
    if (event.target.closest(".field").classList.contains("invalid")) {
      event.target.closest(".field").classList.remove("invalid");
      event.target.closest(".field").querySelector(".error-text").textContent = "";
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
observeReveal();
loadProfile();

const heroVisual = document.querySelector(".hero-visual");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("pointermove", event => {
    if (!heroVisual) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 8;
    heroVisual.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, { passive: true });
}
