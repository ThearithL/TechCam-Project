// Demonstration form: nothing is sent without a backend
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

form.addEventListener("submit", event => {
    event.preventDefault();

    // "required" allows spaces only, so check the trimmed values too
    const values = [...new FormData(form).values()];
    if (values.some(value => !value.trim())) {
        formStatus.textContent = "";
        alert("Please fill in every field.");
        return;
    }

    form.reset();
    formStatus.textContent = "Thank you! Your message was checked.";
});
