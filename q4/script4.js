// Variables and Data Types
function calculateGrade() {

    let marks = [];

    // Getting marks from five subjects
    for (let i = 1; i <= 5; i++) {

        let value = Number(
            document.getElementById("mark" + i).value
        );

        if (value < 0 || value > 100 || isNaN(value)) {
            alert("Please enter valid marks between 0 and 100.");
            return;
        }

        marks.push(value);
    }


    // Operators + Iteration
    let total = 0;

    for (let mark of marks) {
        total += mark;
    }

    let average = total / 5;


    // Selection
    let grade;

    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 80) {
        grade = "A";
    }
    else if (average >= 70) {
        grade = "B";
    }
    else if (average >= 60) {
        grade = "C";
    }
    else if (average >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }


    // Pass / Fail
    let passed = marks.every(mark => mark >= 40);

    let status = passed ? "PASS" : "FAIL";


    // Display result
    document.getElementById("total").textContent = total;

    document.getElementById("average").textContent =
        average.toFixed(2);

    document.getElementById("grade").textContent = grade;

    document.getElementById("status").textContent = status;
}