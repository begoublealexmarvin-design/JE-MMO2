// ===== MENU MOBILE =====
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (toggle) {
    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
        toggle.textContent = nav.classList.contains("active") ? "✖" : "☰";
    });
}

// ===== ANNÉE AUTOMATIQUE FOOTER =====
const year = new Date().getFullYear();
document.querySelectorAll("footer p").forEach(el => {
    el.innerHTML = `© ${year} JE-MMO — Tous droits réservés`;
});
