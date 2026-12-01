import * as AsciinemaPlayer from 'asciinema-player';

const root = document.documentElement;
const mq = window.matchMedia("(prefers-color-scheme: dark)"); //browser preference
const themes = ["light", "dark"];

// reads the user's saved choice from localStorage, returns null if missing or invalid
function getSavedTheme() {
    try {
        const saved = localStorage.getItem("theme");
        return themes.includes(saved) ? saved : null;
    } catch {
        return null;
    }
}

// writes theme value to localStorage once validated
function saveTheme(name) {
    if (!themes.includes(name)) return;
    try { localStorage.setItem("theme", name); } catch {}
}

// modifies an attribute of the root element
function applyTheme(name) {
    if (!themes.includes(name)) return;
    root.setAttribute("data-webtui-theme", `vitesse-${name}`);
}

// applies the saved theme if it exists, OS preference if it does not
applyTheme(getSavedTheme() ?? (mq.matches ? "dark" : "light"));

// listens for a button click to switch the theme
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector('#theme-toggle').addEventListener("click", () => {
        const isDark = root.getAttribute("data-webtui-theme") === "vitesse-dark";
        const next = isDark ? "light" : "dark";
        applyTheme(next);
        saveTheme(next);
    });
});

// watches the browser/OS preference to switch the theme in real time
mq.addEventListener("change", e => {
    if (!getSavedTheme()) applyTheme(e.matches ? "dark" : "light");
});

// asciinema player
const player = document.getElementById('dns-demo');
if (player) {
    AsciinemaPlayer.create('/assets/dns-demo.cast', player, {
        loop: true
    })
}