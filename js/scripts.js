// Small enhancements: fade-in on scroll, active nav link, header border.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("year").textContent = new Date().getFullYear();

    // Light / dark toggle. Follows the system until the visitor picks one.
    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
    const isDark = () => {
        const t = root.getAttribute("data-theme");
        return t ? t === "dark" : systemDark.matches;
    };
    const syncIcon = () => root.classList.toggle("is-dark", isDark());
    syncIcon();
    systemDark.addEventListener("change", syncIcon);
    document.querySelector(".theme-toggle").addEventListener("click", () => {
        const next = isDark() ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) {}
        syncIcon();
    });

    // Fade sections in as they enter the viewport
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("visible");
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.08 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("visible"));
    }

    // Highlight the nav link for the section in view
    const links = [...document.querySelectorAll('.nav a[href^="#"]')];
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const header = document.querySelector(".site-header");

    const onScroll = () => {
        header.classList.toggle("scrolled", window.scrollY > 8);
        let current = null;
        sections.forEach((s) => {
            if (s.getBoundingClientRect().top < window.innerHeight * 0.35) current = s.id;
        });
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
});
