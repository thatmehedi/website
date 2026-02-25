// Background blur + overlay darkening on scroll
window.addEventListener("scroll", () => {
    const bg = document.getElementById("bg");
    const overlay = document.getElementById("bg-dark");
    const navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        bg.style.filter = "blur(9.5px)";
        overlay.style.background = "rgba(0,0,0,0.75)";
    } else {
        bg.style.filter = "blur(7px)";
        overlay.style.background = "rgba(0,0,0,0.6)";
    }

    if (window.scrollY > 20) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Close menu when a link is clicked
const navItems = document.querySelectorAll(".nav-links li a");
navItems.forEach(item => {
    item.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Scroll to top on logo click
const logo = document.getElementById("logo");
logo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Typewriter animation for username
const username = document.getElementById("username");
const text = "thatmehedi";
const typingSpeed = 120; // Speed of each character

let i = 0;
function typeWriter() {
    if (i < text.length) {
        username.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, typingSpeed);
    } else {
        // Animation complete - remove blinking cursor
        username.style.borderRight = "none";
    }
}

// Start typing when page loads
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", typeWriter);
} else {
    typeWriter();
}

// Add smooth scroll to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Observe cards
document.querySelectorAll('.about-item, .skill-tag, .contact-box, .coming-soon').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Active nav link indicator
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active nav style
const style = document.createElement('style');
style.textContent = `
    .nav-links a.active {
        color: #ff006e;
    }
`;
document.head.appendChild(style);
