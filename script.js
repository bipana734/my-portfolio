const words = ["Web Developer", "UI/UX Designer", "Frontend Developer"];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {
        speed = 1500;
        deleting = true;
    } 
    else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        tabButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Hide all tab contents
        tabContents.forEach(content => {
            content.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        // Show selected content
        const selectedTab = button.dataset.tab;

        document.getElementById(selectedTab).classList.add("active");

    });

});
// Initialize EmailJS
emailjs.init({
    publicKey: "Ce-wzOdkYkSa1zY2C",
});

// Select the contact form
const contactForm = document.getElementById("contact-form");

// Handle form submission
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        emailjs.sendForm(
            "service_portfolio",
            "template_qf1bpy2",
            this
        )
        .then(function () {
            alert("Your message has been sent successfully!");
            contactForm.reset();
        })
        .catch(function (error) {
            alert("Failed to send message. Please try again.");
            console.log("EmailJS Error:", error);
        });
    });
}