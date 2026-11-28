/* ==========================================================
   EDIT THIS SECTION: everything personal lives here.
   ========================================================== */

const PROFILE = {
  email: "jermainokila@gmail.com",            // TODO: your real email
  github: "https://github.com/JermainOkila",
  linkedin: " https://www.linkedin.com/in/jermain-okila-368648413",                                // TODO: paste your LinkedIn URL, or leave empty to hide it
  resume: "assets/resume/Jermain_Okila_CV.pdf",
  // Optional: create a free form at https://formspree.io and paste the endpoint
  // (looks like "https://formspree.io/f/xxxxxxxx"). If empty, the form opens the visitor's email app.
  formEndpoint: ""
};

// Skills grouped by layer of a full-stack application.
// Put what you know well in "have". Put things you are still learning in "learning" (shown with a dashed border).
const SKILLS = [
  {
    layer: "Frontend",
    blurb: "What users see and interact with",
    have: ["HTML5", "CSS3", "JavaScript", "Responsive design"],
    learning: []
  },
  {
    layer: "Backend",
    blurb: "Server logic, authentication and business rules",
    have: ["Python", "Django", "PHP", "Laravel","JavaScript"],
    learning: []
  },
  {
    layer: "Mobile",
    blurb: "Android applications",
    have: ["Kotlin"],
    learning: []
  },
  {
    layer: "Databases",
    blurb: "Storing and querying data",
    have: ["Firebase","Laragon's MySQL"],                                  // TODO: add e.g. "MySQL", "SQLite", "PostgreSQL" if you use them
    learning: []
  },
  {
    layer: "APIs and integration",
    blurb: "Connecting the frontend, backend and other services",
    have: ["REST APIs","JSON"],                                  // TODO: e.g. "REST APIs", "JSON"
    learning: []
  },
  {
    layer: "Tools and workflow",
    blurb: "How I build and ship",
    have: ["Git", "GitHub"],
    learning: []                               // TODO: e.g. "Docker", "Linux", "Deployment"
  }
];

// Add a project by copying one block. Remove any you don't want.
// image: optional screenshot path, e.g. "assets/img/projects/music-player.png"
// imageFit: optional; use "contain" to show the full image instead of cropping it.
// live:  optional link to a deployed version. Leave "" if there isn't one.
const PROJECTS = [
  {
    title: "A waste Management mobile application(RecycleMe)",
    description: "Recycle Me is an Android-based waste management application that promotes responsible waste disposal by connecting users with waste collection services and encouraging environmental conservation through smarter waste management",
    stack: ["Kotlin","Firebase"],
    image: "assets/img/RecycleMe-icon.png",
    repo: "https://github.com/JermainOkila/RecycleMe-App.git",
    live: ""
  },
  {
    title: "A waste management system using laravel(website)",
    description: "A Laravel and Livewire waste-collection platform where residents request and pay for pickups, and admins dispatch trucks, track them on a map, and respond to feedback.",
    stack: ["HTML", "CSS", "PHP", "Blade","Laravel","Livewire","Laragon"],
    image: "assets/img/waste.png",
    imageFit: "contain",
    repo: "https://github.com/JermainOkila/waste_management_using-laravel.git",
    live: "https://waste-management-using-laravel.onrender.com"
  },
  {
    title: "OJ-Electronics",
    description: "A clean e-commerce website built with html, css and javascript. it is a responsive website that works on all devices and includes even a shopping cart.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "assets/img/image.png",
    repo: "https://github.com/JermainOkila/oj_electronics.git",
    live: "https://jermainokila.github.io/oj_electronics/"
  }
  /* TODO: add your backend and mobile projects, which matter most for a full-stack role. Example:
  ,{
    title: "Student Management System",
    description: "Django app with login, roles, CRUD for students and courses, and a REST API.",
    stack: ["Python", "Django", "SQLite"],
    image: "",
    repo: "https://github.com/JermainOkila/your-repo",
    live: ""
  }
  */
];

/* ==========================================================
   Page logic. You normally don't need to change anything below.
   ========================================================== */

const $ = (sel, root = document) => root.querySelector(sel);

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) node.append(c);
  return node;
}

function renderSkills() {
  const grid = $("#skillsGrid");
  SKILLS.forEach((group) => {
    if (!group.have.length && !group.learning.length) return; // hide empty groups
    const chips = el("ul", { class: "chips" }, [
      ...group.have.map((s) => el("li", { text: s })),
      ...group.learning.map((s) => el("li", { class: "learning", title: "Currently learning", text: s }))
    ]);
    grid.append(el("article", { class: "skill" }, [
      el("h3", { text: group.layer }),
      el("p", { text: group.blurb }),
      chips
    ]));
  });
}

function renderProjects() {
  const grid = $("#projectsGrid");
  PROJECTS.forEach((p) => {
    const mediaClass = p.imageFit === "contain" ? "project__img project__img--contain" : "project__img";
    const media = el("div", { class: mediaClass });
    if (p.image) media.append(el("img", { src: p.image, alt: `${p.title} screenshot`, loading: "lazy" }));
    else media.textContent = p.title;

    const links = el("div", { class: "project__links" });
    if (p.repo) links.append(el("a", { href: p.repo, target: "_blank", rel: "noopener", text: "Source code" }));
    if (p.live) links.append(el("a", { href: p.live, target: "_blank", rel: "noopener", text: "Live demo" }));

    grid.append(el("article", { class: "project" }, [
      media,
      el("div", { class: "project__body" }, [
        el("h3", { text: p.title }),
        el("p", { text: p.description }),
        el("ul", { class: "chips" }, p.stack.map((s) => el("li", { text: s }))),
        links
      ])
    ]));
  });
}

function applyProfile() {
  document.querySelectorAll("[data-github]").forEach((a) => (a.href = PROFILE.github));

  document.querySelectorAll("[data-email]").forEach((a) => (a.href = `mailto:${PROFILE.email}`));
  document.querySelectorAll("[data-email-text]").forEach((s) => (s.textContent = PROFILE.email));

  if (PROFILE.linkedin) {
    $("#linkedinItem").hidden = false;
    $("[data-linkedin]").href = PROFILE.linkedin;
  }

  document.querySelectorAll("[data-resume]").forEach((a) => {
    if (PROFILE.resume) {
      a.href = PROFILE.resume;
      a.setAttribute("download", "");
    } else {
      a.hidden = true; // hide the button until a resume is provided
    }
  });

  $("#year").textContent = new Date().getFullYear();
}

function setupNav() {
  const toggle = $(".nav__toggle");
  const links = $("#navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function setupForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    status.className = "form__status";
    if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      status.textContent = "Please fill in your name, a valid email and a message.";
      status.classList.add("err");
      return;
    }

    if (PROFILE.formEndpoint) {
      try {
        const res = await fetch(PROFILE.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data
        });
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        status.textContent = "Thanks! Your message was sent.";
        status.classList.add("ok");
      } catch {
        status.textContent = "Sorry, something went wrong. Please email me directly.";
        status.classList.add("err");
      }
    } else {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      status.textContent = "Opening your email app...";
      status.classList.add("ok");
    }
  });
}

renderSkills();
renderProjects();
applyProfile();
setupNav();
setupForm();
