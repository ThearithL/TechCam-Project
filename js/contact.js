// Contact page: nothing is sent (demonstration only)

function sendForm(event) {
    event.preventDefault();
    const form = $("#contact-form");

    for (const value of new FormData(form).values()) {
        if (!value.trim()) {
            alert("Please fill in every field.");
            return;
        }
    }
    form.reset();
    $("#form-status").textContent = "Form checked.";
}

$("#contact-form").addEventListener("submit", sendForm);
