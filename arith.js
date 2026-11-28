// Select the form
const form = document.getElementById("consultationForm");

// Form Submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get user details
    let name = document.getElementById("full-name").value;
    let age = document.getElementById("age").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phoneno").value;

    // Check age
    if (age < 1 || age > 120) {
        alert("Please enter a valid age.");
        return;
    }

    // Check phone number
    if (!/^\d{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Success Message
    alert(
        "Consultation Request Submitted Successfully!\n\n" +
        "Name: " + name +
        "\nAge: " + age +
        "\nEmail: " + email
    );

    form.reset();
});

// Clear Form Message
form.addEventListener("reset", function() {
    console.log("Form has been cleared.");
});


    













