
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").innerText =
        "Thank you! Your message is ready.";

    form.reset();
});
