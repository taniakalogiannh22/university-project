document.addEventListener("DOMContentLoaded", function () {

    let courses = JSON.parse(localStorage.getItem("courses")) || [];
    let index = localStorage.getItem("lastCourseIndex");

    if (index === null || !courses[index]) {
        alert("No course selected.");
        window.location.href = "index.html";
        return;
    }

    const course = courses[index];

    // Εμφάνιση δεδομένων
    document.getElementById("d-code").textContent = course.code;
    document.getElementById("d-title").textContent = course.title;
    document.getElementById("d-description").textContent = course.description;
    document.getElementById("d-semester").textContent = course.semester;
    document.getElementById("d-status").textContent = course.status;
    document.getElementById("d-homepage").textContent = course.homepage || "—";
    document.getElementById("d-email").textContent = course.email || "—";
    document.getElementById("d-specs").textContent = (course.specs || []).join(", ");

    const btnAvailable = document.getElementById("btnAvailable");
    const btnUnavailable = document.getElementById("btnUnavailable");
    const btnDelete = document.getElementById("btnDelete");

    // 🔥 Ενεργοποίηση / Απενεργοποίηση κουμπιών
    function updateButtons() {
        if (course.status === "Available") {
            btnAvailable.disabled = true;
            btnUnavailable.disabled = false;
        } else {
            btnAvailable.disabled = false;
            btnUnavailable.disabled = true;
        }

        document.getElementById("d-status").textContent = course.status;
    }

    updateButtons();

    // 🔥 Make Available
    btnAvailable.addEventListener("click", function () {
        course.status = "Available";
        courses[index] = course;
        localStorage.setItem("courses", JSON.stringify(courses));
        updateButtons();
    });

    // 🔥 Make Unavailable
    btnUnavailable.addEventListener("click", function () {
        course.status = "Unavailable";
        courses[index] = course;
        localStorage.setItem("courses", JSON.stringify(courses));
        updateButtons();
    });

    // ❌ Delete course
    btnDelete.addEventListener("click", function () {
        if (!confirm("Are you sure you want to delete this course?")) return;

        courses.splice(index, 1);
        localStorage.setItem("courses", JSON.stringify(courses));

        alert("Course deleted.");
        window.location.href = "index.html";
    });

});
