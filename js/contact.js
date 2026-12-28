// ===== គ្រប់គ្រង form ទំនាក់ទំនង | Contact form =====
// Contact page: nothing is sent (demonstration only)

// ពិនិត្យ form (គំរូ មិនផ្ញើពិតទេ) | Handle the form (demo, nothing is sent)
function sendForm(event) {
    // កុំឱ្យទំព័រ reload ពេល submit
    event.preventDefault();
    const form = $("#contact-form");

    // ពិនិត្យម្ដងមួយៗក្នុងបញ្ជី
    for (const value of new FormData(form).values()) {
        // បើមានប្រអប់ទទេ ប្រាប់អ្នកប្រើ
        if (!value.trim()) {
            alert("Please fill in every field.");
            return;
        }
    }
    // សម្អាត form ហើយបង្ហាញលទ្ធផល
    form.reset();
    $("#form-status").textContent = "Form checked.";
}

// ពេលមានព្រឹត្តិការណ៍ (ចុច វាយ បើកទំព័រ) ហៅ function
$("#contact-form").addEventListener("submit", sendForm);
