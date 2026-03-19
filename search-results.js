document.addEventListener("DOMContentLoaded", function() {
    const resultsBody = document.getElementById("resultsBody");
    const keywordInput = document.getElementById("keyword");
    const statusFilter = document.getElementById("statusFilter");
    const semesterFilter = document.getElementById("semesterFilter");

    // Παίρνουμε όλα τα μαθήματα από το localStorage
    let courses = JSON.parse(localStorage.getItem("courses")) || [];

    function displayResults(filteredCourses) {
        resultsBody.innerHTML = "";
        if(filteredCourses.length === 0){
            resultsBody.innerHTML = "<tr><td colspan='4'>No courses found</td></tr>";
            return;
        }

        filteredCourses.forEach((course, idx) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${course.code}</td>
                <td>${course.title}</td>
                <td>${course.semester}</td>
                <td>${course.status}</td>
            `;
            row.style.cursor = "pointer";

            // Όταν ο χρήστης πατήσει τη γραμμή
            row.addEventListener("click", function() {
                // Βρίσκουμε τον πραγματικό index του μαθήματος στο array courses
                const courseIndex = courses.findIndex(c => c.code === course.code && c.title === course.title);
                localStorage.setItem("lastCourseIndex", courseIndex);
                window.location.href = "course-details.html";
            });

            resultsBody.appendChild(row);
        });
    }

    function filterCourses() {
        let keyword = keywordInput.value.toLowerCase();
        let status = statusFilter.value;
        let semester = parseInt(semesterFilter.value);

        let filtered = courses.filter(course => {
            let matchKeyword = course.title.toLowerCase().includes(keyword);
            let matchStatus = (status === "All") || (course.status === status);
            let matchSemester = isNaN(semester) || (parseInt(course.semester) > semester);
            return matchKeyword && matchStatus && matchSemester;
        });

        displayResults(filtered);
    }

    // Συνδέουμε τα input events με τη λειτουργία φιλτραρίσματος
    keywordInput.addEventListener("input", filterCourses);
    statusFilter.addEventListener("change", filterCourses);
    semesterFilter.addEventListener("input", filterCourses);

    // Αρχική εμφάνιση όλων των μαθημάτων
    displayResults(courses);
});
