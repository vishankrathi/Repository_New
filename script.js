
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // SEQUENTIAL TYPING AND DELETING EFFECT
    // =====================================

    const typingText = document.getElementById("typing-text");

    const phrases = [
        "Web Developer",
        "MCA Graduate",
        "LeetCode Enthusiast",
        "Graphian"
    ];

    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {

            characterIndex--;

        } else {

            characterIndex++;

        }

        typingText.textContent = currentPhrase.substring(0, characterIndex);

        let speed = isDeleting ? 55 : 100;

        // When complete phrase is displayed
        if (!isDeleting && characterIndex === currentPhrase.length) {

            isDeleting = true;

            speed = 1500;

        }

        // When complete phrase disappears
        else if (isDeleting && characterIndex === 0) {

            isDeleting = false;

            phraseIndex = (phraseIndex + 1) % phrases.length;

            speed = 500;

        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");

        });

    });


    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {

        observer.observe(element);

    });


    // =====================================
    // ACTIVE NAVIGATION
    // =====================================

    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${current}`) {

                link.classList.add("active");

            }

        });

    });


    // =====================================
    // CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailAddress = "your-email@example.com";

        const mailBody = `
Hello Vishank,

Name: ${name}
Email: ${email}

Message:
${message}
        `;

        const mailURL =
            `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

        window.location.href = mailURL;

    });

});
