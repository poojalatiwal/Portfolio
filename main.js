document.addEventListener("DOMContentLoaded", function () {
    console.log("Script loaded");


    const typingElement = document.querySelector(".typing");
    if (typingElement) {
        new Typed(".typing", {
        strings: [
 "AI/ML Enthusiast",
  "Aspiring Software Developer",
  "Aspiring Full Stack Developer",
  "Java Developer "
],

            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1200,
            loop: true
        });
    }
const track = document.querySelector(".project-track");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

if(track && next && prev){

    const cardWidth = 390;

    next.addEventListener("click", () => {

        track.scrollBy({
            left: cardWidth,
            behavior: "smooth"
        });

    });

    prev.addEventListener("click", () => {

        track.scrollBy({
            left: -cardWidth,
            behavior: "smooth"
        });

    });
}

const cards = document.querySelectorAll(".project-card");
let current = 0;

function showCard(index){
    cards.forEach(card => card.classList.remove("active"));
    cards[index].classList.add("active");
}

showCard(0);

document.querySelector(".next").onclick = () => {
    current = (current + 1) % cards.length;
    showCard(current);
};

document.querySelector(".prev").onclick = () => {
    current = (current - 1 + cards.length) % cards.length;
    showCard(current);
};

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