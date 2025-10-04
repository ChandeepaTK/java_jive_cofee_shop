function showContactForm(jobTitle) {
    document.getElementById('jobFormPopup').style.display = 'block';
    document.getElementById('jobType').value = jobTitle;
}

function closeContactForm() {
    document.getElementById('jobFormPopup').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('jobApplicationForm');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        alert("Application submitted successfully!");
        form.reset();
        closeContactForm();
    });
});
