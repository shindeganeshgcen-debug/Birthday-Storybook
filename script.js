/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const intro = document.getElementById("intro");
    const story = document.getElementById("story");

    story.style.opacity = "0";

    setTimeout(() => {

        loader.style.opacity = "0";

    }, 2500);

    setTimeout(() => {

        loader.style.display = "none";

        intro.classList.add("show");

    }, 3400);

});


/* ==========================================
   REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {

    threshold: 0.15

});

revealElements.forEach(element => {

    observer.observe(element);

});


/* ==========================================
   INTRO + MUSIC
========================================== */

const music = document.getElementById("bgMusic");
const intro = document.getElementById("intro");
const story = document.getElementById("story");
const beginBtn = document.getElementById("beginBtn");

beginBtn.addEventListener("click", () => {

    music.volume = 0;

    music.play().catch(err => console.log(err));

    let volume = 0;

    const fade = setInterval(() => {

        if (volume >= 0.45) {

            clearInterval(fade);

        } else {

            volume += 0.02;

            music.volume = volume;

        }

    }, 180);

    intro.style.opacity = "0";
    intro.style.visibility = "hidden";

    story.style.transition = "opacity 2s ease";
    story.style.opacity = "1";

});


/* ==========================================
   FLOATING PARTICLES
========================================== */

const particles = document.getElementById("particles");

function createParticle() {

    const particle = document.createElement("span");

    particle.style.position = "absolute";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.top = "100%";

    const size = Math.random() * 6 + 2;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.borderRadius = "50%";

    particle.style.background = "rgba(212,175,55,0.8)";

    particle.style.boxShadow =
        "0 0 12px rgba(212,175,55,0.8)";

    particle.style.opacity = Math.random();

    particle.style.animation =
        `floatUp ${6 + Math.random() * 5}s linear forwards`;

    particles.appendChild(particle);

    particle.addEventListener("animationend", () => {

        particle.remove();

    });

}

setInterval(createParticle, 350);


/* ==========================================
   FLOATING ANIMATION
========================================== */

const style = document.createElement("style");

style.innerHTML = `

@keyframes floatUp{

0%{

transform:translateY(0);

opacity:0;

}

20%{

opacity:1;

}

100%{

transform:translateY(-120vh);

opacity:0;

}

}

`;

document.head.appendChild(style);


/* ==========================================
   IMAGE HOVER EFFECT
========================================== */

document.querySelectorAll(".image-page img").forEach(img => {

    img.addEventListener("mousemove", (e) => {

        const rect = img.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 8;

        const rotateX = -(y / rect.height - 0.5) * 8;

        img.style.transform = `
            perspective(900px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.04)
        `;

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "";

    });

});


/* ==========================================
   SMOOTH COVER FADE
========================================== */

const cover = document.querySelector(".cover");

window.addEventListener("scroll", () => {

    const scroll = window.scrollY;

    cover.style.opacity = 1 - scroll / 700;

});


/* ==========================================
   CHAPTER FADE-IN
========================================== */

const chapters = document.querySelectorAll(".chapter");

const chapterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.animate([

                {

                    opacity: 0,

                    transform: "translateY(60px)"

                },

                {

                    opacity: 1,

                    transform: "translateY(0)"

                }

            ], {

                duration: 900,

                easing: "ease"

            });

        }

    });

}, {

    threshold: 0.2

});

chapters.forEach(chapter => {

    chapterObserver.observe(chapter);

});


/* ==========================================
   END MESSAGE
========================================== */

console.log("❤️ Happy Birthday Teju ❤️");