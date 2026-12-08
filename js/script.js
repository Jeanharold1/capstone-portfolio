
// Feature 1: Show and hide project details
const detailsButton = document.querySelector("#details-button");
const projectDetails = document.querySelector("#project-details");


if (detailsButton && projectDetails) {
    detailsButton.addEventListener("click", function () {
        const isHidden = projectDetails.hidden;

        projectDetails.hidden = !isHidden;

        detailsButton.textContent = isHidden
            ? "Show Less"
            : "Show More";

        detailsButton.setAttribute(
            "aria-expanded",
            String(isHidden)
        );
    });
}

// Feature 2: Contact form validation
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        formStatus.style.color = "#991b1b";

        if (name.value.trim().length < 2) {
            formStatus.textContent = "Please enter your full name.";
            name.focus();
            return;
        }

        if (!email.validity.valid || email.value.trim() === "") {
            formStatus.textContent = "Please enter a valid email address.";
            email.focus();
            return;
        }

        if (message.value.trim().length < 10) {
            formStatus.textContent = "Please enter at least 10 characters.";
            message.focus();
            return;
        }

        formStatus.style.color = "#166534";
        formStatus.textContent =
            "Validation successful! Your message was not sent.";

        contactForm.reset();
    });
}
