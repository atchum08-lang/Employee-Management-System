document.addEventListener("DOMContentLoaded", function () {

    // Sample Data
    let totalEmployees = 50;
    let totalDepartments = 4;
    let attendanceToday = 45;

    // Update Dashboard Cards
    document.getElementById("employeeCount").innerText = totalEmployees;
    document.getElementById("departmentCount").innerText = totalDepartments;
    document.getElementById("attendanceCount").innerText = attendanceToday;

});