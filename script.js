// Contact Form Functionality

document.getElementById("contactForm").addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Display success message
    document.getElementById("message").innerHTML =
        "Thank you! Your message has been submitted successfully.";

    // Clear form
    this.reset();

});
