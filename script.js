
const consultationForm = document.getElementById("consultationForm");
const formMessage = document.getElementById("formMessage");

// YOUR FORMSPREE ENDPOINT
const formEndpoint = "https://formspree.io/f/moedbkap";

consultationForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const consultationType = document.getElementById("consultationType").value;

    // VALIDATE PHONE NUMBER

    const cleanPhone = phone.replace(/[\s()-]/g, "");
    const phonePattern = /^\+?[0-9]{7,15}$/;

    if (!phonePattern.test(cleanPhone)) {
        formMessage.textContent = "Please enter a valid contact number.";
        formMessage.style.color = "#b00020";
        return;
    }

    // PREPARE FORM DATA

    const formData = new FormData(consultationForm);

    // SHOW LOADING MESSAGE

    formMessage.textContent = "Submitting your consultation request...";
    formMessage.style.color = "#555555";

    try {

        const response = await fetch(formEndpoint, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            formMessage.textContent =
                "Thank you, " + fullName +
                "! Your consultation request has been submitted successfully. We will contact you soon.";

            formMessage.style.color = "#267A43";

            consultationForm.reset();

        } else {

            formMessage.textContent =
                "We could not submit your request. Please try again.";

            formMessage.style.color = "#b00020";

        }

    } catch (error) {

        formMessage.textContent =
            "A connection error occurred. Please check your internet connection and try again.";

        formMessage.style.color = "#b00020";

    }

});
