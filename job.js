function showContactForm(jobTitle) {
    document.getElementById('jobFormPopup').style.display = 'block';
    document.getElementById('jobType').value = jobTitle;
}

function closeContactForm() {
    document.getElementById('jobFormPopup').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('jobApplicationForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Application submitted!');
            closeContactForm();
        });
    }
});
