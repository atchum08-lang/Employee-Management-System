document.getElementById("employeeForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let fullName = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let dob = document.getElementById("dob").value;
    let department = document.getElementById("department").value;
    let designation = document.getElementById("designation").value;
    let joiningDate = document.getElementById("joiningDate").value;
    let address = document.getElementById("address").value.trim();

    if (
        fullName === "" ||
        email === "" ||
        phone === "" ||
        dob === "" ||
        department === "" ||
        designation === "" ||
        joiningDate === "" ||
        address === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    alert("Employee Added Successfully!");

    console.log({
        fullName,
        email,
        phone,
        dob,
        department,
        designation,
        joiningDate,
        address
    });

    document.getElementById("employeeForm").reset();
});

// Cancel Button
document.getElementById("cancelBtn").addEventListener("click", function() {
    document.getElementById("employeeForm").reset();
});