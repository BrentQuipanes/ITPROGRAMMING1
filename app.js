/**
 * 
 *   Name    :     Quipanes, Brent M.
 *   Section :     BSIT-1M
 *   Date    :     15/11/20256
 * 
 */





// Birth Year Verifier
// Button Function
// This function runs when the user clicks the button
function verifyInfo(e) {
    const evt = e || window.event;
    if (evt && evt.preventDefault) evt.preventDefault();

    //-------This is for Input Values-------


    // (these ids must match the ids in the HTML: nameInput, age, birthDate)
    // Get what the user typed in each box
    // .trim() removes extra spaces at the start and end
    const name      = document.getElementById("nameInput").value.trim();
    const age       = document.getElementById("age")      .value.trim();
    const birthDate = document.getElementById("birthDate").value.trim();

    //------This is for Name Validation-------

    // If the name box is empty, show a message and stop
    if (name === "") {
        return showMessage("Please enter your name.", "nameError");
    }

    // Letters, spaces, periods, apostrophes, hyphens, and a comma after the last name
    // If the format is wrong, show a message and stop
    if (!/^[A-Za-z.'\- ]+,\s*[A-Za-z.'\- ]+$/.test(name)) {
        return showMessage(
            "Name format should be: Last Name, First Name Middle Name (e.g., Quipanes, Brent M.).",
            "nameError"
        );
    }

    //-------This is for Age Validation-------


    // Check if the age has only numbers
    if (!/^\d+$/.test(age)) {
        return showMessage("Age must be a number.", "ageError");
    }


    // It will change the age from text to a real number
    const ageNumber = parseInt(age, 10);
    if (ageNumber < 18 || ageNumber > 90) {
        return showMessage("Age must be between 18 and 90.", "ageError");
    }

    //-------This is for Birth Date Validation (MM/DD/YYYY)-------


    // This parts in parentheses are saved as match[1], match[2], and match[3]
    const match = birthDate.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!match) {
        return showMessage("Birth date format should be: MM/DD/YYYY.", "birthDateError");
    }

    const month = parseInt(match[1], 10);
    const day   = parseInt(match[2], 10);
    const year  = parseInt(match[3], 10);

    // JavaScript months start at 0, so i use month - 1
    const birthDateObj = new Date(year, month - 1, day);
    const dateExists =
        birthDateObj.getFullYear() === year &&
        birthDateObj.getMonth() === month - 1 &&
        birthDateObj.getDate() === day;


    // The date is not real, it will show a message and stop
    if (!dateExists) {
        return showMessage(
            "That birth date does not exist. Please check the date and try again.",
            "birthDateError"
        );
    }


    // Get today date
    const today = new Date();
    if (birthDateObj > today) {
        return showMessage("Birth date cannot be in the future.", "birthDateError");
    }

    //------This is for Age and Birth Date Consistency Check-------


    // It will starts with this year minus the birthyear    
    let computedAge = today.getFullYear() - year;

    // Check if the birthday already happened this year
    const hasHadBirthdayThisYear =
        today.getMonth() > month - 1 ||
        (today.getMonth() === month - 1 && today.getDate() >= day);

    // If the birthday has not happened yet, subtract 1 from the age
    if (!hasHadBirthdayThisYear) {
        computedAge--;
    }

    //------This is for possible birth years from the age entered-------

    const yearIfBirthdayPassed = today.getFullYear() - ageNumber;
    const yearIfNotYetBirthday = today.getFullYear() - ageNumber - 1;

    const firstName = getFirstName(name);

    if (computedAge === ageNumber) {
        showMessage(
            `Verified! ${firstName}, your age (${ageNumber}) matches your birth year (${year}).`,
            "success"
        );
    } else {
        showMessage(
            `Mismatch! Your birth date says ${year}, which makes you ${computedAge} years old, ` +
            `but you entered ${ageNumber} as your age. ` +
            `At age ${ageNumber}, your birth year should be either ${yearIfBirthdayPassed} or ${yearIfNotYetBirthday}.`,
            "error"
        );
    }
}

//------This is for pulling the first name out of "Last Name, First Name Middle Name"-------

function getFirstName(fullName) {
    const afterComma = fullName.split(",")[1] || fullName;
    return afterComma.trim().split(/\s+/)[0];
}

//------This is for showing the result message under the button (created automatically)-------

function showMessage(text, type) {
    let box = document.getElementById("resultMessage");
    if (!box) {
        box    = document.createElement("p");
        box.id = "resultMessage";
        box.setAttribute("role", "alert");
        document.getElementById("submitBtn").insertAdjacentElement("afterend", box);
    }
    box.textContent        = text;
    box.style.marginTop    = "18px";
    box.style.padding      = "10px 12px";
    box.style.borderRadius = "8px";
    box.style.fontSize     = "1rem";

    if (type === "success") {
        box.style.background = "#e6f7ec";
        box.style.color      = "#146c2e";
    } else {
        box.style.background = "#fdecea";
        box.style.color      = "#a12622";
    }
}

document.addEventListener("DOMContentLoaded", function () {

    //-------This is for auto-inserting slashes while typing the birth date (MM/DD/YYYY)-------


    
    const birthInput = document.getElementById("birthDate");
    if (birthInput) {
        birthInput.setAttribute("maxlength", "10");
        birthInput.addEventListener("input", function () {


            // Remove anything that is not a number, then keep only the first 8 digits
            // (2 for month + 2 for day + 4 for year = 8)
            let digits = birthInput.value.replace(/\D/g, "").slice(0, 8);


            // This variable holds the text we will show in the box
            let out = digits;

            // If there are more than 4 digits, add a slash after the month and after the day
            // Example: 08502003 becomes 08/05/2003
            if (digits.length > 4) {
                out = digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4);
            } else if (digits.length > 2) {
                out = digits.slice(0, 2) + "/" + digits.slice(2);
            }
            birthInput.value = out;
        });
    }

    //-------This is for only allowing digits in the age field-------


    // Get the age input box from the page using its id
    const ageInput = document.getElementById("age");
    if (ageInput) {
        ageInput.addEventListener("input", function () {
            ageInput.value = ageInput.value.replace(/\D/g, "").slice(0, 3);
        });
    }
});