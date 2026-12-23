/* ============================================
   CENTRAL CONFIGURATION — EDIT YOUR DETAILS HERE
   ============================================ */
const SITE_CONFIG = {
    name: "Hamza",
    email: "hamzamalikriaz@gmail.com",
    whatsappNumber: "923205421126",
    whatsappDefaultMessage: "Hi Hamza, I visited your portfolio and would like to discuss a website project.",
    githubUrl: "https://github.com/hamzaeweb",
    instagramUrl: "https://www.instagram.com/notyour_hamzae/",
    tiktokUrl: "https://www.tiktok.com/@notyour_hamzae",
    formEndpoint: "", // Optional: Formspree URL for direct email delivery on GitHub Pages

    whatsappMessages: [
        "Looking for a professional website?",
        "Need an e-commerce store for your business?",
        "Want to build your next big idea?",
        "Need a modern business website?",
        "Let's discuss your project!",
        "Have a website idea? Let's make it happen."
    ],

    projects: [
        {
            number: "01",
            title: "Exactitude Estimation — Estimating Web Page",
            status: "Live Project",
            description: "A professional construction estimating and material takeoff website designed to help contractors review services and request accurate quotes.",
            image: "assets/images/project-estimating.jpg",
            tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
            liveUrl: "https://exactitudeestimation.com/estimating-page/",
            projectUrl: "https://exactitudeestimation.com/estimating-page/"
        },
        {
            number: "02",
            title: "Verve Coffee Roasters — E-Commerce Store",
            status: "E-Commerce Website",
            description: "A modern online coffee store featuring clean product showcases, promotional banners, subscription options, and a responsive shopping experience.",
            image: "assets/images/project-ecommerce.jpg",
            tags: ["HTML5", "CSS3", "JavaScript", "E-Commerce"],
            liveUrl: "https://vervecoffee.com/",
            projectUrl: "https://vervecoffee.com/"
        },
        {
            number: "03",
            title: "Veblyx — Website-as-a-Service Platform",
            status: "Business Website",
            description: "A clean corporate business website presenting managed website plans, service breakdowns, pricing, and clear WhatsApp lead-generation CTAs.",
            image: "assets/images/project-business.jpg",
            tags: ["HTML5", "CSS3", "JavaScript", "Responsive"],
            liveUrl: "https://veblyx.com/",
            projectUrl: "https://veblyx.com/"
        },
        {
            number: "04",
            title: "Home First Real Estate — Property Portal",
            status: "Real Estate Platform",
            description: "A luxury real estate listing platform in Dubai featuring a full-bleed skyline hero, buy/rent toggles, property type filters, and viewing booking.",
            image: "assets/images/project-realestate.jpg",
            tags: ["PHP", "MySQL", "JavaScript", "Responsive"],
            liveUrl: "https://homefirstrealestatellc.com/",
            projectUrl: "https://homefirstrealestatellc.com/"
        },
        {
            number: "05",
            title: "Linee Panel — SMM & Growth Web App",
            status: "Web Application",
            description: "A social media growth panel featuring a clean split-screen authentication page, service catalog navigation, and API documentation links.",
            image: "assets/images/project-landing.jpg",
            tags: ["HTML5", "CSS3", "JavaScript", "PHP"],
            liveUrl: "https://lineepanel.com/login",
            projectUrl: "https://lineepanel.com/login"
        }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        setTimeout(() => preloader.classList.add("hidden"), 450);
    }

    const currentYear = document.getElementById("currentYear");
    if (currentYear) currentYear.textContent = new Date().getFullYear();

    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    window.addEventListener("scroll", () => {
        if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 24);
    }, { passive: true });

    const cursorGlow = document.getElementById("cursorGlow");
    if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", (e) => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });
    }

    const projectsContainer = document.getElementById("projectsContainer");
    if (projectsContainer) {
        projectsContainer.innerHTML = SITE_CONFIG.projects.map((p) => {
            const liveBtn = p.liveUrl
                ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live Preview ↗</a>`
                : `<span class="btn btn-outline" aria-disabled="true">Live Preview</span>`;
            const viewBtn = p.projectUrl
                ? `<a href="${p.projectUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">View Project</a>`
                : `<span class="btn btn-outline" aria-disabled="true">View Project</span>`;
            const tagsHtml = p.tags.map((t) => `<span>${t}</span>`).join("");

            return `
                <article class="project-item reveal">
                    <div class="project-media">
                        <img src="${p.image}" alt="${p.title} preview" onerror="this.remove();">
                        <span class="project-media-fallback" aria-hidden="true">${p.number}</span>
                    </div>
                    <div class="project-content">
                        <span class="project-index">${p.number}</span>
                        <h3>${p.title}</h3>
                        <span class="project-status-badge">${p.status}</span>
                        <p>${p.description}</p>
                        <div class="project-tags">${tagsHtml}</div>
                        <div class="project-actions">${liveBtn}${viewBtn}</div>
                    </div>
                </article>
            `;
        }).join("");
    }

    const contactLinksContainer = document.getElementById("contactLinksContainer");
    if (contactLinksContainer) {
        const waUrl = SITE_CONFIG.whatsappNumber
            ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(SITE_CONFIG.whatsappDefaultMessage)}`
            : "";

        const items = [
            { label: "Email", url: SITE_CONFIG.email ? `mailto:${SITE_CONFIG.email}` : "", text: SITE_CONFIG.email || "Add in script.js" },
            { label: "WhatsApp", url: waUrl, text: SITE_CONFIG.whatsappNumber ? "Chat Now ↗" : "Add number in script.js" },
            { label: "GitHub", url: SITE_CONFIG.githubUrl, text: "github.com/hamzaeweb ↗" },
            { label: "Instagram", url: SITE_CONFIG.instagramUrl, text: "@notyour_hamzae ↗" },
            { label: "TikTok", url: SITE_CONFIG.tiktokUrl, text: "@notyour_hamzae ↗" }
        ];

        contactLinksContainer.innerHTML = items.map((item) => {
            if (item.url) {
                const ext = item.url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
                return `<a href="${item.url}"${ext} class="contact-link-item">${item.label}<span>${item.text}</span></a>`;
            }
            return `<div class="contact-link-item is-disabled" aria-disabled="true">${item.label}<span>${item.text}</span></div>`;
        }).join("");
    }

        const waToggle = document.getElementById("waToggle");
    const waQuickReplies = document.getElementById("waQuickReplies");
    const waRotatingMsg = document.getElementById("waRotatingMsg");

    if (waToggle && waQuickReplies) {
        waToggle.addEventListener("click", () => {
            const hidden = waQuickReplies.classList.toggle("is-hidden");
            waToggle.setAttribute("aria-expanded", String(!hidden));
        });
    }

    if (waRotatingMsg && SITE_CONFIG.whatsappMessages.length > 0) {
        let msgIndex = 0;
        setInterval(() => {
            waRotatingMsg.style.opacity = "0";
            setTimeout(() => {
                msgIndex = (msgIndex + 1) % SITE_CONFIG.whatsappMessages.length;
                waRotatingMsg.textContent = SITE_CONFIG.whatsappMessages[msgIndex];
                waRotatingMsg.style.opacity = "1";
            }, 300);
        }, 4000);
    }


    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                formStatus.textContent = "Please fill in all fields with valid details.";
                return;
            }

            if (SITE_CONFIG.formEndpoint) {
                formStatus.textContent = "Sending message...";
                try {
                    const res = await fetch(SITE_CONFIG.formEndpoint, {
                        method: "POST",
                        body: new FormData(contactForm),
                        headers: { Accept: "application/json" }
                    });
                    if (res.ok) {
                        formStatus.textContent = "Message sent successfully! Thank you.";
                        contactForm.reset();
                    } else {
                        formStatus.textContent = "Could not send message right now. Please try again.";
                    }
                } catch {
                    formStatus.textContent = "Network error. Please try emailing directly.";
                }
            } else {
                const name = document.getElementById("name").value.trim();
                const subject = document.getElementById("subject").value.trim();
                const message = document.getElementById("message").value.trim();
                if (SITE_CONFIG.email) {
                    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\n\n${message}`)}`;
                    formStatus.textContent = "Opening your email client...";
                } else {
                    formStatus.textContent = "Form ready! Add your Formspree URL or email inside script.js (SITE_CONFIG).";
                }
            }
        });
    }

    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        revealEls.forEach((el) => obs.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("visible"));
    }
});
