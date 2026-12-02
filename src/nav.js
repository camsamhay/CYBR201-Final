const pages = [
    { href: "phishing.html", label: "Phishing" },
    { href: "netsec.html", label: "Network Security" },
    { href: "security-principles.html", label: "Security Principles" },
    { href: "webdev.html", label: "Secure Web Development" },
    { href: "contact.html", label: "Contact" },
];

const nav = document.querySelector("#top-nav");

if (nav) {
    const home = document.createElement("a");
    home.id = "home";
    home.href = "index.html";
    const brand = document.createElement("span");
    const em = document.createElement("em")
    em.textContent  = "Cyber Camp"
    brand.append(em);
    home.append(brand);
    nav.append(home);

    // highlights the link for the page you're on
    const current = location.pathname.split("/").pop() || "index.html";

    for (const page of pages) {
        const link = document.createElement("a");
        link.href = page.href;
        link.textContent = page.label;
        if (page.href === current) link.setAttribute("aria-current", "page");
        nav.append(link);
    }

    const label = document.createElement("label");
    const toggle = document.createElement("input");
    toggle.id = "theme-toggle";
    toggle.type = "checkbox";
    toggle.setAttribute("is-", "switch");
    label.append(toggle, " Light/Dark");
    nav.append(label);
}