document.addEventListener("DOMContentLoaded", function () {
    console.log("Script loaded");


    const typingElement = document.querySelector(".typing");
    if (typingElement) {
        new Typed(".typing", {
        strings: [
 "AI & Technology Enthusiast",
  "Aspiring Software Developer",
  "Aspiring Full Stack Developer",
  "Java Developer (Fresher)"
],

            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1200,
            loop: true
        });
    }

    const currentPage = window.location.pathname.split("/").pop().replace(".html", "") || "index";
    console.log("Current page:", currentPage);

    const links = {
        "index": "home-link",
        "about": "about-link",
        "skills": "skills-link",
        "projects": "projects-link",
        "contact": "contact-link",
    };

    for (const [page, linkId] of Object.entries(links)) {
        const linkElement = document.getElementById(linkId);
        if (linkElement && currentPage === page) {
            linkElement.addEventListener("click", function (event) {
                event.preventDefault();
                alert(`You are already on the ${linkElement.textContent} page!`);
            });
        }
    }
});

const menuIcon = document.querySelector(".menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
    navbar.classList.toggle("active");
};