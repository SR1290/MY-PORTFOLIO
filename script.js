
// =====================================
// 1. DARK / LIGHT THEME TOGGLE
// =====================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

function updateTheme(isLight) {
    document.body.classList.toggle("light-theme", isLight);

    themeIcon.classList.toggle("fa-sun", isLight);
    themeIcon.classList.toggle("fa-moon", !isLight);

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );
}

// Dark theme is the default
let savedTheme = null;

try {
    savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
    console.warn("Theme preference could not be loaded.");
}

updateTheme(savedTheme === "light");

themeToggle.addEventListener("click", () => {
    const isLight = !document.body.classList.contains("light-theme");

    updateTheme(isLight);

    try {
        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }
});


// =====================================
// 2. MOBILE NAVIGATION MENU
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const menuIcon = menuToggle.querySelector("i");

function closeMenu() {
    navLinks.classList.remove("open");

    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

// Close menu with Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// Close menu if the screen becomes desktop-sized
window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});


// =====================================
// 3. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("active");
    });
}


// =====================================
// 4. BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// 5. AUTOMATIC COPYRIGHT YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();

// INTERACTIVE PARTICLE NETWORK ANIMATION

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let width = 0;
let height = 0;

const mouse = {
    x: null,
    y: null,
    radius: 150
};

const particleCount = window.innerWidth < 768 ? 45 : 85;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;

        this.size = Math.random() * 2 + 1;
    }

    move() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) {
            this.vx *= -1;
        }

        if (this.y < 0 || this.y > height) {
            this.vy *= -1;
        }

        // Mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius && distance > 0) {
                const force = (mouse.radius - distance) / mouse.radius;

                this.x += (dx / distance) * force * 2;
                this.y += (dy / distance) * force * 2;
            }
        }
    }

    draw() {
        ctx.beginPath();

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fillStyle = "#38bdf8";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#38bdf8";

        ctx.fill();

        ctx.shadowBlur = 0;
    }
}

function createParticles() {
    particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {

            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 130) {
                const opacity = 1 - distance / 130;

                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);

                ctx.strokeStyle = `rgba(56, 189, 248, ${opacity * 0.35})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {
        particle.move();
        particle.draw();
    });

    connectParticles();

    requestAnimationFrame(animateParticles);
}

// Mouse movement
window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener("mouseout", (event) => {
    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

// Mobile touch interaction
window.addEventListener("touchmove", (event) => {
    mouse.x = event.touches[0].clientX;
    mouse.y = event.touches[0].clientY;
}, { passive: true });

window.addEventListener("touchend", () => {
    mouse.x = null;
    mouse.y = null;
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateParticles();

/* =====================================
   6. EMAILJS CONTACT FORM
===================================== */

// Initialize EmailJS
emailjs.init({
    publicKey: "BbHZH_j7P72mHcKfF"
});

// Select form elements
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

// Handle form submission
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    submitBtn.disabled = true;
    submitBtn.innerHTML = "Sending...";

    formStatus.textContent = "Sending your message...";

    emailjs.sendForm(
        "service_6wo91ky",
        "template_3ecraif",
        contactForm
    )

    .then(function(response) {

        console.log("SUCCESS!", response.status);

        formStatus.textContent =
            "Message sent successfully! Thank you for contacting me.";

        formStatus.style.color = "#22c55e";

        contactForm.reset();

    })

    .catch(function(error) {

        console.error("EMAIL ERROR:", error);

        formStatus.textContent =
            "Failed to send message. Please try again.";

        formStatus.style.color = "#ef4444";

    })

    .finally(function() {

        submitBtn.disabled = false;

        submitBtn.innerHTML =
            'Send Message <i class="fas fa-paper-plane"></i>';

    });

});
