document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");
    const confirmationMessage = document.getElementById("confirmation-message");
    const supportType = document.getElementById("support-type");
    const otherSupport = document.getElementById("other-support");

    supportType.addEventListener("change", function () {
        if (supportType.value === "other") {
            otherSupport.style.display = "block";
        } else {
            otherSupport.style.display = "none";
        }
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        form.style.display = "none";
        confirmationMessage.classList.remove("hidden");
    });
});