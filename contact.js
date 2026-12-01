
// =================================
// CYBER CAMP CONTACT FORM
// =================================

// Get the form and confirmation message

const contactForm = document.getElementById("contact-form");

const confirmationMessage = document.getElementById(
    "confirmation-message"
);


// Listen for form submission

contactForm.addEventListener("submit", function(event) {

    // Prevent the page from reloading

    event.preventDefault();


    // Get user input

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const category = document.getElementById("category").value;

    const description = document.getElementById("description").value.trim();


    // Hide previous confirmation message

    confirmationMessage.hidden = true;


    // =================================
    // VALIDATION RULE 1: REQUIRED FIELDS
    // =================================

    if (!name || !email || !category || !description) {

        alert("Please complete all fields before submitting.");

        return;
    }


    // =================================
    // VALIDATION RULE 2: NAME LENGTH
    // =================================

    if (name.length > 80) {

        alert("Your name cannot exceed 80 characters.");

        return;
    }


    // =================================
    // VALIDATION RULE 3: EMAIL FORMAT
    // =================================

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email) || email.length > 254) {

        alert("Please enter a valid email address.");

        return;
    }


    // =================================
    // VALIDATION RULE 4: CATEGORY
    // =================================

    const validCategories = ["Email", "SMS", "Voice"];

    if (!validCategories.includes(category)) {

        alert("Please select a valid scam category.");

        return;
    }


    // =================================
    // VALIDATION RULE 5: DESCRIPTION
    // =================================

    if (description.length > 2000) {

        alert("Your description cannot exceed 2,000 characters.");

        return;
    }


    // =================================
    // SUCCESSFUL SUBMISSION
    // =================================

    // Display confirmation safely using textContent

    confirmationMessage.textContent =
        "Thank you for your submission!";

    confirmationMessage.hidden = false;


    // Clear all form fields

    contactForm.reset();


    // Move keyboard focus to confirmation message

    confirmationMessage.setAttribute("tabindex", "-1");

    confirmationMessage.focus();

});
