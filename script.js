const text = " ./welcome.sh ";
let i = 0;

function typeWriter() {
    const typewriterElement = document.getElementById("typewriter");
    if (typewriterElement && i < text.length) {
        typewriterElement.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    } else {
        // Hide splash after typing finishes
        setTimeout(() => {
            const splash = document.querySelector(".splash-screen");
            if (splash) {
                splash.classList.add("hidden");
                showSection('welcome');
            }
        }, 500);
    }
}

function showSection(id) {
    // 1. Hide all sections AND the welcome div
    const allContent = document.querySelectorAll(".section, .welcome");
    allContent.forEach(el => el.classList.remove("active"));

    // 2. Show the one you clicked
    const target = document.getElementById(id);
    if (target) {
        target.classList.add("active");
    }

    // 3. Highlight the active nav item
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute('onclick').includes(id)) {
            item.classList.add("active");
        }
    });
}

window.addEventListener("load", () => {
    typeWriter();
});
