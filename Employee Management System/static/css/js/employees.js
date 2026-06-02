// Search Employee
const searchInput = document.getElementById("searchEmployee");
const tableRows = document.querySelectorAll("#employeeTable tbody tr");

searchInput.addEventListener("keyup", function () {
    let value = this.value.toLowerCase();

    tableRows.forEach(row => {
        let text = row.textContent.toLowerCase();
        row.style.display = text.includes(value) ? "" : "none";
    });
});

// Add Employee Button
document.getElementById("addEmployeeBtn").addEventListener("click", function () {
    alert("Add Employee Form Open");
    // Add Employee page redirect 
    // window.location.href = "add_employee.html";
});

// Edit Employee Button
const editButtons = document.querySelectorAll(".edit-btn");

editButtons.forEach(button => {
    button.addEventListener("click", function () {
        let employeeId = this.dataset.id;
        alert("Edit Employee ID: " + employeeId);

        // Edit page redirect
        // window.location.href = `edit_employee.html?id=${employeeId}`;
    });
});