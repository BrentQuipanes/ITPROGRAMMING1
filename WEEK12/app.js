// ARRAY: a list of many subjects. Counting starts at 0.
const subjects = ["IT103", "IT104", "GEN05", "GEN06", "PE001"];

// OBJECT: information about ONE student (name: value)
const student = {

    name: "Brent Quipanes",
    course: "BSIT",
    yearLevel: 1,
    isEnrolled: true

};

// Find the places on the webpage
const listEl = document.getElementById("subjectList");
const profileEl = document.getElementById("profile");

// Show the array as a numbered list
function showSubjects() {
    let html = "";
    for (let i = 0; i < subjects.length; i++) {
        html += `<li>${i + 1}. ${subjects[i]}</li>`;
    }
    listEl.innerHTML = html;
}

// Show the object as labelled lines
function showProfile() {
    profileEl.innerHTML = `
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Course:</strong> ${student["course"]}</p>
        <p><strong>Year Level:</strong> ${student.yearLevel}</p>
        <p><strong>Enrolled:</strong> ${student.isEnrolled}</p>
    `;
}

// Button: change ALL 5 subjects, then show them again
document.getElementById("subjectBtn").addEventListener("click", function () {
    const newSubjects = ["IT104", "IT105", "GEN07", "GEN08", "PE002"];

    for (let i = 0; i < newSubjects.length; i++) {
        subjects[i] = newSubjects[i];    // replace position i
    }

    showSubjects();
});

// Button: change one property in the object, then show it again
document.getElementById("profileBtn").addEventListener("click", function () {
    student.yearLevel = 2;
    showProfile();
});

// Show everything when the page opens
showSubjects();
showProfile();