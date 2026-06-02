document.addEventListener("DOMContentLoaded", () => {

    const rows = document.querySelectorAll("#attendanceTable tbody tr");

    let totalEmployees = rows.length;
    let presentCount = 0;
    let absentCount = 0;
    let leaveCount = 0;

    rows.forEach(row => {
        const status = row.querySelector(".status").textContent.trim();

        if (status === "Present") {
            presentCount++;
        } else if (status === "Absent") {
            absentCount++;
        } else if (status === "On Leave") {
            leaveCount++;
        }
    });

    document.getElementById("totalEmployees").textContent = totalEmployees;
    document.getElementById("presentEmployees").textContent = presentCount;
    document.getElementById("absentEmployees").textContent = absentCount;
    document.getElementById("leaveEmployees").textContent = leaveCount;

    // Search Function
    document.getElementById("searchInput").addEventListener("keyup", function () {
        let value = this.value.toLowerCase();

        rows.forEach(row => {
            let text = row.textContent.toLowerCase();

            if (text.includes(value)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });

});