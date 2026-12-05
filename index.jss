
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("formStatus");

    if (!name || !email || !message) {

        status.style.color = "red";
        status.textContent = "Please fill all the fields.";

        return;
    }

    status.style.color = "green";

    status.textContent =
        "Thank you, " + name +
        "! Your message has been received in this demo.";

    contactForm.reset();

});


// CURRENT YEAR IN FOOTER

document.querySelector(".copyright").innerHTML =
    "© " + new Date().getFullYear() +
    " SANATAN. Created for Educational Purposes.";
