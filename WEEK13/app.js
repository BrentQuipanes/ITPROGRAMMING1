// Laboratory 13 - Record List Manager (Arrays of Objects)

// ===== DATA =====
// An array of objects. Every object has the SAME keys: id, name, course, grade
// const is OK for the array, because we only push/splice INSIDE it (we never replace it)
const students = [
    { id: 1, name: "Joshua Garcia", course: "BSIT - 1M", grade: 92 },   // index 0
    { id: 2, name: "Arthur Nery",   course: "BSIT - 1M", grade: 74 },   // index 1
    { id: 3, name: "Piolo Pascual", course: "BSED - 1A", grade: 88 },   // index 2
    { id: 4, name: "James Reid",    course: "BSIT - 1M", grade: 65 },   // index 3
    { id: 5, name: "Enrique Gil",   course: "BSBA - 1A", grade: 81 }    // index 4
];

// let, because this number changes every time we add a student (nextId++)
let nextId = 6;

// const, because these two never change
const rowsEl    = document.getElementById("rows");      // the table body
const messageEl = document.getElementById("message");   // where messages show


// ===== RENDER (show the table on the page) =====
function renderTable(list) {
    // Empty state: if there are no records, show a friendly message
    if (list.length === 0) {
        rowsEl.innerHTML = "<tr><td colspan='4'>No records yet.</td></tr>";
        return;   // stop here
    }

    let html = "";   // let, because we keep adding rows to it (+=)

    // let i, because i++ changes it every loop
    // i < list.length (not <=) so we do not go past the end of the array
    for (let i = 0; i < list.length; i++) {
        const s = list[i];   // const, because s is a new student each loop and is never changed

        html += "<tr>";
        html += "<td>" + s.id + "</td>";
        html += "<td>" + s.name + "</td>";
        html += "<td>" + s.course + "</td>";
        html += "<td>" + s.grade + "</td>";
        html += "</tr>";
    }

    // Write all the rows to the page ONCE, after the loop
    rowsEl.innerHTML = html;
}


// ===== ADD a new student =====
function addRecord() {
    // const, because we only read these values once and never change them
    const name   = document.getElementById("addName").value;
    const course = document.getElementById("addCourse").value;
    const grade  = Number(document.getElementById("addGrade").value);   // Number() turns text into a number

    // Check that the user filled in everything
    if (name === "" || course === "" || grade === 0) {
        messageEl.innerHTML = "Please fill in all the boxes.";
        return;
    }

    // Check that the grade makes sense
    if (grade < 0 || grade > 100) {
        messageEl.innerHTML = "Grade must be from 0 to 100.";
        return;
    }

    // push() adds the new student at the END of the array
    students.push({ id: nextId, name: name, course: course, grade: grade });
    nextId++;   // the next student will get a new id

    messageEl.innerHTML = name + " was added.";
    renderTable(students);   // always re-render after a change
}


// ===== EDIT a student's grade =====
function editRecord() {
    const id       = Number(document.getElementById("editId").value);
    const newGrade = Number(document.getElementById("editGrade").value);

    // Look for the record that has this id
    let index = -1;   // let, because it changes when we find the student (-1 = not found yet)
    for (let i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            index = i;   // found it! remember the position
        }
    }

    // If index is still -1, there is no student with that id
    if (index === -1) {
        messageEl.innerHTML = "No record with ID " + id + ".";
        return;
    }

    // Check that the new grade makes sense
    if (newGrade < 0 || newGrade > 100) {
        messageEl.innerHTML = "Grade must be from 0 to 100.";
        return;
    }

    students[index].grade = newGrade;   // change the property
    messageEl.innerHTML = "Grade of " + students[index].name + " changed to " + newGrade + ".";
    renderTable(students);
}


// ===== REMOVE a student =====
function removeRecord() {
    const id = Number(document.getElementById("removeId").value);

    // Find the position again every time (positions shift after a removal!)
    let index = -1;
    for (let i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            index = i;
        }
    }

    // If not found, show a message and stop
    if (index === -1) {
        messageEl.innerHTML = "No record with ID " + id + ".";
        return;
    }

    // Save the name first, because after splice the student is gone
    const removedName = students[index].name;

    // splice(index, 1) removes ONE student at that position
    students.splice(index, 1);

    messageEl.innerHTML = removedName + " was removed.";
    renderTable(students);
}


// ===== START =====
// Show the table when the page first opens
renderTable(students);