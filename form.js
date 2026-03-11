// JavaScript code for form validation

// Retrieve the form and input field
const form = document.getElementById("myForm");
const inputField = document.getElementById("inputField");

// Add event listener to form submit
form.addEventListener("submit", function(event) {

    // Prevent form from submitting automatically
    event.preventDefault();

    // Retrieve the input field value
    const inputValue = inputField.value;

    // Regular expression pattern for alphanumeric input (letters and numbers only)
    const regex = /^[a-zA-Z0-9]+$/;

    // Check if the input value matches the pattern
    if (regex.test(inputValue)) {
        // Valid input: display confirmation
        alert("Form submitted successfully! Input is valid.");

        // Since wcet server doesn't process forms,
        // we just simulate submission
        form.submit();
    } else {
        // Invalid input: display error message
        alert("Error: Input must be alphanumeric (letters and numbers only).");
    }
});