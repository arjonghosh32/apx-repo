/* ---------- CONFIG: edit these values to customize the site quickly ---------- */
const config = {
  siteName: "Bondhu",
  role: "Frontend Developer",
  hero: {
    titlePrefix: "হাই, আমি",
    name: "Bondhu",
    bio: "আমি responsive, clean এবং fast ওয়েবসাইট বানাই। HTML, CSS, JavaScript দিয়ে interactive UI তৈরি করি।"
  },
  profile: {
    name: "Bondhu",
    location: "Dhaka, Bangladesh",
    image: "profile.jpg" // put profile.jpg next to index.html
  },
  projects: [
    { title: "Landing Page", desc: "Responsive landing page using HTML & CSS", img: "" },
    { title: "Todo App", desc: "Vanilla JS interactive todo app", img: "" },
    { title: "Portfolio Generator", desc: "Template-based generator", img: "" },
    { title: "API Dashboard", desc: "Simple dashboard demo", img: "" }
  ],
  contact: {
    backendUrl: "http://localhost:5000/send", // change when you deploy backend
    emailTo: "ghosharjon49@gmail.com" // recipient
  }
};
/* ------------------------------------------------------------------------------ */

document.addEventListener("DOMContentLoaded", () => {
  // Fill text content from config
  document.getElementById("site-name").textContent = config.siteName;
  document.getElementById("site-role").textContent = config.role;
  document.getElementById("hero-name").textContent = config.hero.name;
  document.getElementById("hero-title").innerHTML = `${config.hero.titlePrefix} <span id="hero-name">${config.hero.name}</span>`;
  document.getElementById("hero-bio").textContent = config.hero.bio;
  document.getElementById("profile-img").src = config.profile.image;
  document.getElementById("profile-name").textContent = config.profile.name;
  document.getElementById("profile-location").textContent = config.profile.location;
  document.getElementById("footer-name").textContent = config.siteName;
  document.getElementById("year").textContent = new Date().getFullYear();

  // Render projects
  const projectsList = document.getElementById("projects-list");
  projectsList.innerHTML = "";
  config.projects.forEach((p, idx) => {
    const div = document.createElement("div");
    div.className = "project-item fade-in";
    div.innerHTML = `
      ${p.img ? `<img src="${p.img}" style="width:100%;border-radius:8px;margin-bottom:8px;">` : ""}
      <h4>${p.title}</h4>
      <p class="muted">${p.desc}</p>
    `;
    projectsList.appendChild(div);
    // simple reveal delay
    setTimeout(()=>div.classList.add("show"), 120*idx);
  });

  // Small interactive behavior
  document.getElementById("themeToggle").addEventListener("click", ()=>{
    document.documentElement.classList.toggle("lightmode");
    // you can expand to toggle CSS variables for light mode
  });

  // Contact form submission
  const form = document.getElementById("contactForm");
  const status = document.getElementById("form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "Sending...";
    const payload = {
      name: document.getElementById("input-name").value,
      email: document.getElementById("input-email").value,
      message: document.getElementById("input-message").value,
      to: config.contact.emailTo
    };
    try {
      const res = await fetch(config.contact.backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(await res.text());
      status.textContent = "Message sent — thank you!";
      form.reset();
    } catch (err) {
      status.textContent = "Failed to send message. Check server.";
      console.error(err);
    }
  });

  document.getElementById("clearBtn").addEventListener("click", ()=>form.reset());
});
