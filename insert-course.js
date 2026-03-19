document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("courseForm");

    // Hover messages
    const hoverMessages = {
        code: "Format: 3 κεφαλαία γράμματα + 3 ψηφία (π.χ. MAT101)",
        title: "Μόνο ελληνικά γράμματα (κεφαλαία ή μικρά, επιτρέπονται κενά και τόνοι)",
        description: "Μέχρι 300 χαρακτήρες, χωρίς αριθμούς",
        semester: "Αριθμός 0-10",
        status: "Επιλέξτε Available ή Unavailable",
        homepage: "Εισάγετε έγκυρο URL",
        email: "Εισάγετε έγκυρο email",
        specs: "Μπορούν να επιλεγούν έως 3 κατευθύνσεις"
    };

    // Προσθήκη hover σε όλα τα πεδία
    Object.keys(hoverMessages).forEach(id => {
        const field = document.getElementById(id);
        if(field){
            field.addEventListener("mouseenter", () => {
                field.title = hoverMessages[id];
            });
        }
    });

    function clearErrors() {
        const errorElems = document.querySelectorAll(".error-msg");
        errorElems.forEach(e => e.remove());
        const errorFields = document.querySelectorAll(".error");
        errorFields.forEach(f => f.classList.remove("error"));
    }

    function showError(field, message) {
        field.classList.add("error");
        const span = document.createElement("span");
        span.className = "error-msg text-danger small";
        span.textContent = message;
        field.parentNode.appendChild(span);
    }

    function validateForm(values) {
        let valid = true;
        clearErrors();

        // Code: 3 κεφαλαία γράμματα + 3 ψηφία
        if(!/^[A-Z]{3}[0-9]{3}$/.test(values.code)) {
            showError(document.getElementById("code"), "Πρέπει να είναι 3 κεφαλαία γράμματα + 3 ψηφία");
            valid = false;
        }

        // Title: μόνο ελληνικά γράμματα με ή χωρίς τόνους και κενά
        if(!/^[α-ωΑ-ΩΆΈΉΊΌΎΏάέήίόύώϊϋΪΫ\s]+$/.test(values.title)) {
            showError(document.getElementById("title"), "Το πεδίο δέχεται μόνο ελληνικά γράμματα (κεφαλαία ή μικρά) και κενά");
            valid = false;
        }

        // Description: max 300 chars, χωρίς αριθμούς
        if(values.description.length > 300 || /[0-9]/.test(values.description)) {
            showError(document.getElementById("description"), "Μέχρι 300 χαρακτήρες και χωρίς αριθμούς");
            valid = false;
        }

        // Semester: 0-10
        if(isNaN(values.semester) || values.semester < 0 || values.semester > 10) {
            showError(document.getElementById("semester"), "Τιμή από 0 έως 10");
            valid = false;
        }

        // Status: υποχρεωτικό
        if(values.status !== "Available" && values.status !== "Unavailable") {
            showError(document.getElementById("status"), "Επιλέξτε Available ή Unavailable");
            valid = false;
        }

        // Homepage: έγκυρο URL ή κενό
        if(values.homepage && !/^(https?:\/\/)?([\w\-]+(\.[\w\-]+)+)(\/[\w\-._~:/?#[\]@!$&'()*+,;=.]+)?$/.test(values.homepage)) {
            showError(document.getElementById("homepage"), "Εισάγετε έγκυρο URL");
            valid = false;
        }

        // Email: έγκυρο email ή κενό
        if(values.email && !/^\S+@\S+\.\S+$/.test(values.email)) {
            showError(document.getElementById("email"), "Εισάγετε έγκυρο email");
            valid = false;
        }

        // Specs: έως 3 επιλογές
        if(values.specs.length > 3) {
            showError(document.querySelector('input[name="specs"]'), "Μέχρι 3 κατευθύνσεις");
            valid = false;
        }

        return valid;
    }

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        // Παίρνουμε τιμές
        const values = {
            code: document.getElementById("code").value.trim(),
            title: document.getElementById("title").value.trim(),
            description: document.getElementById("description").value.trim() || "...",
            semester: parseInt(document.getElementById("semester").value),
            status: document.getElementById("status").value,
            homepage: document.getElementById("homepage").value.trim(),
            email: document.getElementById("email").value.trim(),
            specs: Array.from(document.querySelectorAll('input[name="specs"]:checked')).map(cb => cb.value)
        };

        if(!validateForm(values)) return;

        // Αποθήκευση στο localStorage
        let courses = JSON.parse(localStorage.getItem("courses")) || [];
        courses.push(values);
        localStorage.setItem("courses", JSON.stringify(courses));
        localStorage.setItem("lastCourseIndex", courses.length - 1);

        alert("Course added successfully!");
        form.reset();
        // Reset description default
        document.getElementById("description").value = "...";
        window.location.href = "course-details.html";
    });

    // Clear button
    form.addEventListener("reset", function() {
        setTimeout(() => {
            document.getElementById("description").value = "...";
            clearErrors();
        }, 0);
    });

});
