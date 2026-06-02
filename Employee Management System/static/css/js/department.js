document.addEventListener("DOMContentLoaded", () => {

    // Department Count
    const rows = document.querySelectorAll("#departmentTable tbody tr");

    document.getElementById("totalDepartments").textContent = rows.length;

    let totalEmployees = 0;

    rows.forEach(row => {
        totalEmployees += parseInt(
            row.querySelector(".employee-count").textContent
        );
    });

    document.getElementById("totalEmployees").textContent = totalEmployees;

    // Search Department
    document.getElementById("searchDepartment")
        .addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        rows.forEach(row => {
            let text = row.textContent.toLowerCase();

            row.style.display =
                text.includes(value) ? "" : "none";
        });
    });

    // Add Department Button
    document.getElementById("addDepartmentBtn")
        .addEventListener("click", () => {

        alert("Add Department Page Open");

        // window.location.href = "add_department.html";
    });

    // Action Button
    document.querySelectorAll(".action-btn")
        .forEach(button => {

        button.addEventListener("click", () => {

            let department =
                button.dataset.department;

            alert(
                "Department: " + department +
                "\n\nEdit / Delete Action"
            );
        });
    });

});