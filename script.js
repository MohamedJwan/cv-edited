//////////////////////////////
// 🌐 LANGUAGE SYSTEM
//////////////////////////////

const langToggle = document.getElementById("langToggle");

let currentLang = localStorage.getItem("lang") || "ar";

function setLanguage(lang) {

    document.querySelectorAll("[data-ar]").forEach(el => {
        el.textContent = lang === "ar"
            ? el.dataset.ar
            : el.dataset.en;
    });

    document.querySelectorAll("[data-ar-placeholder]").forEach(el => {
        el.placeholder = lang === "ar"
            ? el.dataset.arPlaceholder
            : el.dataset.enPlaceholder;
    });

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    if (langToggle) {
        langToggle.textContent = lang === "ar" ? "EN" : "AR";
    }

    localStorage.setItem("lang", lang);
    currentLang = lang;
}

if (langToggle) {
    langToggle.addEventListener("click", () => {
        const newLang = currentLang === "ar" ? "en" : "ar";
        setLanguage(newLang);
    });
}

//////////////////////////////
// 🌙 THEME SYSTEM
//////////////////////////////

const themeToggle = document.getElementById("themeToggle");

let currentTheme = localStorage.getItem("theme") || "light";

function setTheme(theme) {

    document.body.classList.toggle("dark", theme === "dark");

    if (themeToggle) {
        themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    }

    localStorage.setItem("theme", theme);
    currentTheme = theme;
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const newTheme = currentTheme === "light" ? "dark" : "light";
        setTheme(newTheme);
    });
}

//////////////////////////////
// 📌 ACTIVE NAV (OPTIMIZED)
//////////////////////////////

const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {

    let scrollPos = window.scrollY + 120;

    sections.forEach(section => {
        if (
            scrollPos >= section.offsetTop &&
            scrollPos < section.offsetTop + section.offsetHeight
        ) {
            navLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + section.id) {
                    link.classList.add("active");
                }
            });
        }
    });
}

// throttle scroll (performance boost)
let ticking = false;

window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateActiveNav();
            ticking = false;
        });
        ticking = true;
    }
});

//////////////////////////////
// 🚀 INITIAL LOAD
//////////////////////////////

window.addEventListener("DOMContentLoaded", () => {
    setLanguage(currentLang);
    setTheme(currentTheme);
    updateActiveNav();
});