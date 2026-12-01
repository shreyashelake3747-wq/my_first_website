// Welcome message in browser console
console.log("Welcome to Bramha Café!");

// Feedback form
const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        alert(
            "Thank you " + name +
            " for sharing your feedback with Bramha Café!"
        );

        feedbackForm.reset();

    });

}