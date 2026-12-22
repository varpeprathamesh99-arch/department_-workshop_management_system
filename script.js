function showMessage() {
    alert("Welcome to Department Workshop Management System!");
}// Student Management System

let students = JSON.parse(
    localStorage.getItem("students")
) || [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");

// Save student records
function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Display students
function displayStudents(data = students) {

    if (!studentList) return;

    studentList.innerHTML = "";

    data.forEach((student) => {

        const row = document.createElement("tr");

        [
            student.name,
            student.roll,
            student.department,
            student.mobile
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteStudent(student.roll);
        };

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}

// Add student
if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const student = {
            name: document.getElementById("name").value.trim(),
            roll: document.getElementById("roll").value.trim(),
            department: document.getElementById("department").value.trim(),
            mobile: document.getElementById("mobile").value.trim()
        };

        if (students.some(s => s.roll === student.roll)) {
            alert("This Roll Number already exists!");
            return;
        }

        students.push(student);

        saveStudents();
        displayStudents();

        form.reset();

        alert("Student Added Successfully!");
    });
}

// Delete student
function deleteStudent(roll) {

    if (confirm("Are you sure you want to delete this student?")) {

        students = students.filter(
            student => student.roll !== roll
        );

        saveStudents();
        displayStudents();
    }
}

// Search student
if (search) {

    search.addEventListener("input", function() {

        const keyword = search.value.toLowerCase();

        const filtered = students.filter(student =>
            student.name.toLowerCase().includes(keyword) ||
            student.roll.toLowerCase().includes(keyword)
        );

        displayStudents(filtered);
    });
}

// Load saved records
displayStudents();