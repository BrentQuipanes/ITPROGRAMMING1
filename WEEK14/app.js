// Laboratory 14 - Browser-Based List Manager
// What is this about?
//   We start from the Week 13 student table and add BUTTONS that use
//   array methods: push (add), findIndex + splice (remove),
//   filter (search), and sort (arrange the list).

// ===== DATA (same idea as Week 13) =====
// An array of objects. Every object has the SAME keys: id, name, course, grade
// const is OK for the array, because we only push/splice INSIDE it (we never replace it)
const students = [
    { id: 1, name: "Joshua Garcia", course: "BSIT - 1M", grade: 92 },
    { id: 2, name: "Arthur Nery",   course: "BSIT - 1M", grade: 74 },
    { id: 3, name: "Piolo Pascual", course: "BSED - 1A", grade: 88 },
    { id: 4, name: "James Reid",    course: "BSIT - 1M", grade: 65 },
    { id: 5, name: "Enrique Gil",   course: "BSBA - 1A", grade: 81 }
];

// let, because this number changes every time we add a student (nextId++)
let nextId = 6;

// Places on the page where we write the table and messages
const rowsEl    = document.getElementById("rows");
const messageEl = document.getElementById("message");


// ===== RENDER: show a list of students in the table =====
// It shows whatever list we give it (all students, search results, or sorted copy)
function renderTable(list) {
    // Empty state / not-found: nothing to show
    if (list.length === 0) {
        rowsEl.innerHTML = "<tr><td colspan='4'>No records found.</td></tr>";
        return;
    }

    let html = "";
    for (let i = 0; i < list.length; i++) {
        const s = list[i];
        html += "<tr>";
        html += "<td>" + s.id + "</td>";
        html += "<td>" + s.name + "</td>";
        html += "<td>" + s.course + "</td>";
        html += "<td>" + s.grade + "</td>";
        html += "</tr>";
    }
    rowsEl.innerHTML = html;   // write to the page once
}


// ===== ADD button: push a new record, then re-render =====
function addRecord() {
    const name   = document.getElementById("addName").value;
    const course = document.getElementById("addCourse").value;
    const grade  = Number(document.getElementById("addGrade").value);

    // Make sure the user filled in everything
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
    nextId++;

    messageEl.innerHTML = name + " was added.";
    renderTable(students);
}


// ===== REMOVE button: findIndex to locate, splice to remove =====
function removeRecord() {
    const id = Number(document.getElementById("removeId").value);

    // findIndex() looks through the array and gives the POSITION of the
    // first student whose id matches. If nobody matches, it gives -1.
    // (s => s.id === id) means: "for each student s, is s.id equal to id?"
    const index = students.findIndex(s => s.id === id);

    // -1 means NOT FOUND (index 0 is a real position, so we compare with -1)
    if (index === -1) {
        messageEl.innerHTML = "ID " + id + " does not exist.";
        return;
    }

    // splice(index, 1) removes ONE student at that position
    students.splice(index, 1);

    messageEl.innerHTML = "Student with ID " + id + " was removed.";
    renderTable(students);
}


// ===== SEARCH box: filter by name, NOT case-sensitive =====
function searchRecord() {
    // Turn what the user typed into small letters, so "BRENT" and "brent" are the same
    const term = document.getElementById("searchBox").value.toLowerCase();

    // filter() gives back ALL students that pass the test.
    // We also make each name small letters, then check if it includes the term.
    const results = students.filter(s => s.name.toLowerCase().includes(term));

    // Not-found message if nothing matched
    if (results.length === 0) {
        messageEl.innerHTML = "No matching records found.";
    } else {
        messageEl.innerHTML = results.length + " record(s) found.";
    }
    renderTable(results);
}

// Show the full list again after searching or sorting
function showAll() {
    messageEl.innerHTML = "";
    renderTable(students);
}


// ===== SORT buttons =====
// sort() changes the array it is used on. To keep the ORIGINAL order safe,
// we first make a copy with [...students] and sort the copy.
// The little function (a, b) tells sort how to compare two students.

// Grade ascending (low to high): a.grade - b.grade
function sortGradeAsc() {
    const copy = [...students];
    copy.sort((a, b) => a.grade - b.grade);
    messageEl.innerHTML = "Sorted by grade: low to high.";
    renderTable(copy);
}

// Grade descending (high to low): b.grade - a.grade (a and b swapped)
function sortGradeDesc() {
    const copy = [...students];
    copy.sort((a, b) => b.grade - a.grade);
    messageEl.innerHTML = "Sorted by grade: high to low.";
    renderTable(copy);
}

// Name A to Z: for TEXT we use localeCompare instead of minus
function sortName() {
    const copy = [...students];
    copy.sort((a, b) => a.name.localeCompare(b.name));
    messageEl.innerHTML = "Sorted by name: A to Z.";
    renderTable(copy);
}


// ===== START: show the table when the page opens =====
renderTable(students);