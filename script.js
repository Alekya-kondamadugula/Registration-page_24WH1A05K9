document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registrationForm");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        // Clear previous errors
        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("phoneError").textContent = "";
        document.getElementById("dateError").textContent = "";
        document.getElementById("termsError").textContent = "";
        document.getElementById("successMessage").textContent = "";

        // Remove old borders
        document.querySelectorAll("input, select, textarea")
            .forEach(field => {
                field.classList.remove("input-error");
                field.classList.remove("input-success");
            });

        let isValid = true;

        const fullName = document.getElementById("fullName");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const arrivalDate = document.getElementById("arrivalDate");
        const departureDate = document.getElementById("departureDate");
        const terms = document.getElementById("terms");

        // Name Validation
        if (fullName.value.trim().length < 3) {

            document.getElementById("nameError").textContent =
                "Name must contain at least 3 characters.";

            fullName.classList.add("input-error");
            isValid = false;

        } else {
            fullName.classList.add("input-success");
        }

        // Email Validation
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {

            document.getElementById("emailError").textContent =
                "Enter a valid email address.";

            email.classList.add("input-error");
            isValid = false;

        } else {
            email.classList.add("input-success");
        }

        // Phone Validation
        const phonePattern =
            /^[0-9]{10}$/;

        if (!phonePattern.test(phone.value.trim())) {

            document.getElementById("phoneError").textContent =
                "Phone number must contain exactly 10 digits.";

            phone.classList.add("input-error");
            isValid = false;

        } else {
            phone.classList.add("input-success");
        }

        // Date Validation
        if (
            arrivalDate.value !== "" &&
            departureDate.value !== "" &&
            arrivalDate.value > departureDate.value
        ) {

            document.getElementById("dateError").textContent =
                "Departure date must be after arrival date.";

            departureDate.classList.add("input-error");
            isValid = false;
        }

        // Terms Validation
        if (!terms.checked) {

            document.getElementById("termsError").textContent =
                "Please accept Terms & Conditions.";

            isValid = false;
        }

        // Success
        if (isValid) {

            document.getElementById("successMessage").textContent =
                "🎉 Registration Successful! Welcome to TechFest 2026.";

            form.reset();

            document.querySelectorAll("input, select, textarea")
                .forEach(field => {
                    field.classList.remove("input-success");
                });
        }

    });

});