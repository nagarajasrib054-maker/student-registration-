let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");

let editIndex = -1;

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const studentId = document.getElementById("studentId").value.trim();

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    // Phone validation
    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    // Student ID duplicate validation
    const duplicateId = students.some(function(student, index) {
        return student.studentId === studentId && index !== editIndex;
    });

    if (duplicateId) {
        alert("Student ID already exists!");
        return;
    }

    // Roll number duplicate validation
    const roll = document.getElementById("roll").value.trim();

    const duplicateRoll = students.some(function(student, index) {
        return student.roll === roll && index !== editIndex;
    });

    if (duplicateRoll) {
        alert("Roll Number already exists!");
        return;
    }

    const student = {
        studentId: studentId,
        registrationDate: document.getElementById("registrationDate").value,
        name: document.getElementById("name").value.trim(),
        roll: roll,
        email: email,
        phone: phone,
        branch: document.getElementById("branch").value,
        year: document.getElementById("year").value
    };

    if (editIndex !== -1) {
        students[editIndex] = student;
        editIndex = -1;

        document.querySelector("button[type='submit']").textContent =
            "Add Student";
    } else {
        students.push(student);
    }

    saveData();
    form.reset();
    displayStudents();
    updateDashboard();
});

function displayStudents(studentList = students) {
    table.innerHTML = "";

    studentList.forEach(function(student) {
        const originalIndex = students.indexOf(student);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.studentId}</td>
            <td>${student.registrationDate}</td>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.branch}</td>
            <td>${student.year}</td>
            <td>
                <button class="edit-btn"
                    onclick="editStudent(${originalIndex})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteStudent(${originalIndex})">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}

function editStudent(index) {
    const student = students[index];

    document.getElementById("studentId").value = student.studentId;
    document.getElementById("registrationDate").value =
        student.registrationDate;
    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;
    document.getElementById("branch").value = student.branch;
    document.getElementById("year").value = student.year;

    editIndex = index;

    document.querySelector("button[type='submit']").textContent =
        "Update Student";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteStudent(index) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
        students.splice(index, 1);

        saveData();
        displayStudents();
        updateDashboard();
    }
}

search.addEventListener("input", function() {
    const searchText = search.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {
        return (
            student.name.toLowerCase().includes(searchText) ||
            student.roll.toLowerCase().includes(searchText)
        );
    });

    displayStudents(filteredStudents);
});

function saveData() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

function updateDashboard() {
    const total = students.length;

    const aiml = students.filter(function(student) {
        return student.branch === "AIML";
    }).length;

    const other = total - aiml;

    document.getElementById("totalStudents").textContent = total;
    document.getElementById("aimlStudents").textContent = aiml;
    document.getElementById("otherStudents").textContent = other;
}

displayStudents();
updateDashboard();
function clearAllStudents() {

    if (students.length === 0) {
        alert("No students to delete!");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to delete ALL students?"
    );

    if (confirmClear) {
        students = [];

        saveData();
        displayStudents();
        updateDashboard();

        alert("All students deleted successfully!");
    }
}
function logout() {
    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {
        window.location.href = "login.html";
    }
}