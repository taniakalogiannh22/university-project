document.addEventListener("DOMContentLoaded", function() {
    const courses = JSON.parse(localStorage.getItem("courses")) || [];

    // Σύνολο μαθημάτων
    document.getElementById("totalCount").textContent = courses.length;

    // Active / Unavailable
    const activeCount = courses.filter(c => c.status === "Available").length;
    const inactiveCount = courses.filter(c => c.status === "Unavailable").length;
    document.getElementById("activeCount").textContent = activeCount;
    document.getElementById("inactiveCount").textContent = inactiveCount;

    // 5 πιο πρόσφατα
    const recentList = document.getElementById("recentList");
    recentList.innerHTML = "";
    courses.slice(-5).reverse().forEach(course => {
        const li = document.createElement("li");
        li.classList.add("list-group-item");
        li.textContent = `${course.code} - ${course.title} (Εξάμηνο ${course.semester})`;
        recentList.appendChild(li);
    });

    // Μαθήματα ανά εξάμηνο
    const semesterContainer = document.getElementById("semesterContainer");
    semesterContainer.innerHTML = "";
    const semesters = {};

    courses.forEach(course => {
        const sem = course.semester;
        if(!semesters[sem]) semesters[sem] = [];
        semesters[sem].push(course.code);
    });

    Object.keys(semesters).sort((a,b)=>a-b).forEach(sem => {
        const col = document.createElement("div");
        col.className = "col-6 col-md-3";

        const box = document.createElement("div");
        box.className = "semester-box text-center p-2";
        box.innerHTML = `<h6>${sem}ο Εξάμηνο</h6>`;
        semesters[sem].forEach(code => {
            const p = document.createElement("p");
            p.className = "mb-0 small";
            p.textContent = code;
            box.appendChild(p);
        });

        col.appendChild(box);
        semesterContainer.appendChild(col);
    });
});
