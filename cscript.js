/* =========================================
   ATTENDX - DATA
========================================= */

// Load students from LocalStorage

let students =
    JSON.parse(
        localStorage.getItem("attendx_students")
    ) || [];


// Load attendance from LocalStorage

let attendance =
    JSON.parse(
        localStorage.getItem("attendx_attendance")
    ) || [];


// =========================================
// LOGIN SYSTEM
// =========================================

const loginPage =
    document.getElementById("loginPage");

const app =
    document.getElementById("app");

const loginForm =
    document.getElementById("loginForm");

const loginMessage =
    document.getElementById("loginMessage");


// Demo account

const DEMO_USERNAME = "admin";

const DEMO_PASSWORD = "admin123";


// Check whether user is already logged in

if (
    localStorage.getItem("attendx_logged_in")
    === "true"
) {

    showApp();

}


// Login

loginForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const username =
            document
                .getElementById("username")
                .value
                .trim();


        const password =
            document
                .getElementById("password")
                .value;


        if (
            username === DEMO_USERNAME &&
            password === DEMO_PASSWORD
        ) {

            localStorage.setItem(
                "attendx_logged_in",
                "true"
            );


            localStorage.setItem(
                "attendx_username",
                username
            );


            showApp();

        } else {

            loginMessage.textContent =
                "Invalid username or password.";

            loginMessage.style.color =
                "#dc2626";

        }

    }
);


// Show application

function showApp() {

    loginPage.classList.add("hidden");

    app.classList.remove("hidden");


    const username =
        localStorage.getItem(
            "attendx_username"
        ) || "Admin";


    document.getElementById(
        "loggedInUser"
    ).textContent = username;


    document.getElementById(
        "welcomeName"
    ).textContent =
        capitalize(username);


    updateDashboard();

    displayStudents();

    displayAttendance();

    displayReports();

}


// Capitalize username

function capitalize(text) {

    return text.charAt(0).toUpperCase()
        + text.slice(1);

}


// =========================================
// PASSWORD SHOW/HIDE
// =========================================

document
    .getElementById("togglePassword")
    .addEventListener(
        "click",
        function() {

            const password =
                document.getElementById(
                    "password"
                );


            if (
                password.type === "password"
            ) {

                password.type = "text";

                this.textContent = "Hide";

            } else {

                password.type = "password";

                this.textContent = "Show";

            }

        }
    );


// =========================================
// LOGOUT
// =========================================

document
    .getElementById("logoutButton")
    .addEventListener(
        "click",
        function() {

            localStorage.removeItem(
                "attendx_logged_in"
            );

            localStorage.removeItem(
                "attendx_username"
            );


            app.classList.add("hidden");

            loginPage.classList.remove(
                "hidden"
            );


            document.getElementById(
                "loginForm"
            ).reset();

        }
    );


// =========================================
// NAVIGATION
// =========================================

const navItems =
    document.querySelectorAll(
        ".nav-item"
    );


navItems.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {

                const section =
                    this.dataset.section;

                showSection(section);


                navItems.forEach(
                    item =>
                        item.classList.remove(
                            "active"
                        )
                );


                this.classList.add(
                    "active"
                );

            }
        );

    }
);


// =========================================
// SHOW SECTION
// =========================================

function showSection(sectionName) {

    document
        .querySelectorAll(
            ".page-section"
        )
        .forEach(
            section =>
                section.classList.remove(
                    "active"
                )
        );


    const section =
        document.getElementById(
            sectionName
        );


    if (section) {

        section.classList.add(
            "active"
        );

    }


    updateHeader(sectionName);


    if (sectionName === "students") {

        displayStudents();

    }


    if (sectionName === "attendance") {

        displayAttendance();

    }


    if (sectionName === "reports") {

        displayReports();

    }


    if (sectionName === "dashboard") {

        updateDashboard();

    }

}


// =========================================
// HEADER TEXT
// =========================================

function updateHeader(section) {

    const title =
        document.getElementById(
            "pageTitle"
        );

    const subtitle =
        document.getElementById(
            "pageSubtitle"
        );


    const pages = {

        dashboard: [
            "Dashboard",
            "Overview of your attendance system"
        ],

        students: [
            "Students",
            "Manage registered students"
        ],

        attendance: [
            "Attendance",
            "Mark and manage student attendance"
        ],

        reports: [
            "Reports",
            "View attendance performance"
        ]

    };


    if (pages[section]) {

        title.textContent =
            pages[section][0];

        subtitle.textContent =
            pages[section][1];

    }

}


// =========================================
// QUICK NAVIGATION BUTTONS
// =========================================

document
    .querySelectorAll(
        "[data-go]"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                function() {

                    const section =
                        this.dataset.go;


                    showSection(section);


                    navItems.forEach(
                        item => {

                            item.classList.toggle(
                                "active",
                                item.dataset.section
                                === section
                            );

                        }
                    );

                }
            );

        }
    );


// =========================================
// ADD STUDENT
// =========================================

document
    .getElementById("studentForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const id =
                document
                    .getElementById(
                        "studentId"
                    )
                    .value
                    .trim();


            const name =
                document
                    .getElementById(
                        "studentName"
                    )
                    .value
                    .trim();


            const course =
                document
                    .getElementById(
                        "course"
                    )
                    .value
                    .trim();


            const semester =
                document
                    .getElementById(
                        "semester"
                    )
                    .value;


            // Check duplicate ID

            const exists =
                students.some(
                    student =>
                        student.id.toLowerCase()
                        === id.toLowerCase()
                );


            if (exists) {

                alert(
                    "A student with this ID already exists."
                );

                return;

            }


            const newStudent = {

                id: id,

                name: name,

                course: course,

                semester: semester,

                createdAt:
                    new Date().toISOString()

            };


            students.push(
                newStudent
            );


            saveStudents();


            this.reset();


            displayStudents();

            updateDashboard();

            displayReports();


            alert(
                "Student added successfully!"
            );

        }
    );


// =========================================
// SAVE STUDENTS
// =========================================

function saveStudents() {

    localStorage.setItem(
        "attendx_students",
        JSON.stringify(students)
    );

}


// =========================================
// DISPLAY STUDENTS
// =========================================

function displayStudents() {

    const list =
        document.getElementById(
            "studentList"
        );


    list.innerHTML = "";


    const search =
        document
            .getElementById(
                "searchStudent"
            )
            .value
            .toLowerCase()
            .trim();


    const filtered =
        students.filter(
            student =>

                student.name
                    .toLowerCase()
                    .includes(search)

                ||

                student.id
                    .toLowerCase()
                    .includes(search)

                ||

                student.course
                    .toLowerCase()
                    .includes(search)
        );


    if (filtered.length === 0) {

        list.innerHTML = `

            <tr>
                <td colspan="5">

                    <div class="empty-state">

                        No students found.

                    </div>

                </td>
            </tr>

        `;

        return;

    }


    filtered.forEach(
        student => {

            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    <strong>
                        ${escapeHTML(student.id)}
                    </strong>
                </td>

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${escapeHTML(student.course)}
                </td>

                <td>
                    ${escapeHTML(student.semester)}
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteStudent('${escapeAttribute(student.id)}')">

                        Delete

                    </button>

                </td>

            `;


            list.appendChild(row);

        }
    );

}


// =========================================
// SEARCH STUDENTS
// =========================================

document
    .getElementById(
        "searchStudent"
    )
    .addEventListener(
        "input",
        displayStudents
    );


// =========================================
// DELETE STUDENT
// =========================================

function deleteStudent(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this student?"
        );


    if (!confirmDelete) {

        return;

    }


    students =
        students.filter(
            student =>
                student.id !== id
        );


    saveStudents();


    // Remove attendance records

    attendance =
        attendance.filter(
            record =>
                record.studentId !== id
        );


    saveAttendance();


    displayStudents();

    displayAttendance();

    displayReports();

    updateDashboard();

}


// =========================================
// ATTENDANCE DATE
// =========================================

const attendanceDate =
    document.getElementById(
        "attendanceDate"
    );


const today =
    getLocalDate();


attendanceDate.value =
    today;


attendanceDate.addEventListener(
    "change",
    function() {

        displayAttendance();

    }
);


// =========================================
// GET LOCAL DATE
// =========================================

function getLocalDate() {

    const date =
        new Date();


    const year =
        date.getFullYear();


    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");


    const day =
        String(
            date.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;

}


// =========================================
// DISPLAY ATTENDANCE
// =========================================

function displayAttendance() {

    const list =
        document.getElementById(
            "attendanceList"
        );


    list.innerHTML = "";


    if (students.length === 0) {

        list.innerHTML = `

            <tr>
                <td colspan="4">

                    <div class="empty-state">

                        Add students first
                        to mark attendance.

                    </div>

                </td>
            </tr>

        `;

        return;

    }


    const date =
        attendanceDate.value;


    students.forEach(
        student => {

            const record =
                findAttendance(
                    student.id,
                    date
                );


            const status =
                record
                ? record.status
                : "Absent";


            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    <strong>
                        ${escapeHTML(student.id)}
                    </strong>
                </td>

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${escapeHTML(student.course)}
                </td>

                <td>

                    <button
                        class="attendance-btn ${
                            status === "Present"
                            ? "present"
                            : "absent"
                        }"
                        onclick="toggleAttendance(
                            '${escapeAttribute(student.id)}'
                        )">

                        ${status}

                    </button>

                </td>

            `;


            list.appendChild(row);

        }
    );

}


// =========================================
// FIND ATTENDANCE
// =========================================

function findAttendance(
    studentId,
    date
) {

    return attendance.find(
        record =>

            record.studentId === studentId
            &&
            record.date === date
    );

}


// =========================================
// TOGGLE ATTENDANCE
// =========================================

function toggleAttendance(
    studentId
) {

    const date =
        attendanceDate.value;


    const index =
        attendance.findIndex(
            record =>

                record.studentId
                === studentId

                &&

                record.date
                === date
        );


    if (index === -1) {

        attendance.push({

            studentId: studentId,

            date: date,

            status: "Present"

        });

    } else {

        if (
            attendance[index].status
            === "Present"
        ) {

            attendance[index].status =
                "Absent";

        } else {

            attendance[index].status =
                "Present";

        }

    }


    saveAttendance();


    displayAttendance();

    updateDashboard();

    displayReports();

}


// =========================================
// SAVE ATTENDANCE
// =========================================

function saveAttendance() {

    localStorage.setItem(
        "attendx_attendance",
        JSON.stringify(attendance)
    );

}


// =========================================
// DASHBOARD
// =========================================

function updateDashboard() {

    const total =
        students.length;


    const todayDate =
        getLocalDate();


    let present = 0;


    students.forEach(
        student => {

            const record =
                findAttendance(
                    student.id,
                    todayDate
                );


            if (
                record
                &&
                record.status === "Present"
            ) {

                present++;

            }

        }
    );


    const absent =
        total - present;


    const percentage =
        total > 0
        ? Math.round(
            (present / total) * 100
        )
        : 0;


    document.getElementById(
        "totalStudents"
    ).textContent = total;


    document.getElementById(
        "presentToday"
    ).textContent = present;


    document.getElementById(
        "absentToday"
    ).textContent = absent;


    document.getElementById(
        "attendancePercentage"
    ).textContent =
        percentage + "%";


    displayRecentStudents();

}


// =========================================
// RECENT STUDENTS
// =========================================

function displayRecentStudents() {

    const list =
        document.getElementById(
            "recentStudents"
        );


    list.innerHTML = "";


    const recent =
        students.slice(-5).reverse();


    if (recent.length === 0) {

        list.innerHTML = `

            <tr>
                <td colspan="4">

                    <div class="empty-state">

                        No students added yet.

                    </div>

                </td>
            </tr>

        `;

        return;

    }


    recent.forEach(
        student => {

            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    ${escapeHTML(student.id)}
                </td>

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${escapeHTML(student.course)}
                </td>

                <td>
                    ${escapeHTML(student.semester)}
                </td>

            `;


            list.appendChild(row);

        }
    );

}


// =========================================
// REPORTS
// =========================================

function displayReports() {

    const list =
        document.getElementById(
            "reportList"
        );


    list.innerHTML = "";


    if (students.length === 0) {

        list.innerHTML = `

            <tr>
                <td colspan="5">

                    <div class="empty-state">

                        No student data available.

                    </div>

                </td>
            </tr>

        `;

        return;

    }


    students.forEach(
        student => {

            const records =
                attendance.filter(
                    record =>
                        record.studentId
                        === student.id
                );


            const present =
                records.filter(
                    record =>
                        record.status
                        === "Present"
                ).length;


            const absent =
                records.filter(
                    record =>
                        record.status
                        === "Absent"
                ).length;


            const total =
                present + absent;


            const percentage =
                total > 0
                ? Math.round(
                    (present / total) * 100
                )
                : 0;


            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    ${escapeHTML(student.id)}
                </td>

                <td>
                    ${escapeHTML(student.name)}
                </td>

                <td>
                    ${present}
                </td>

                <td>
                    ${absent}
                </td>

                <td>
                    <strong>
                        ${percentage}%
                    </strong>
                </td>

            `;


            list.appendChild(row);

        }
    );

}


// =========================================
// DARK MODE
// =========================================

const themeToggle =
    document.getElementById(
        "themeToggle"
    );


if (
    localStorage.getItem(
        "attendx_theme"
    ) === "dark"
) {

    document.body.classList.add(
        "dark"
    );

    themeToggle.innerHTML =
        "☀️ <span>Light Mode</span>";

}


themeToggle.addEventListener(
    "click",
    function() {

        document.body.classList.toggle(
            "dark"
        );


        const dark =
            document.body.classList.contains(
                "dark"
            );


        localStorage.setItem(
            "attendx_theme",
            dark
            ? "dark"
            : "light"
        );


        this.innerHTML =
            dark
            ? "☀️ <span>Light Mode</span>"
            : "🌙 <span>Dark Mode</span>";

    }
);


// =========================================
// SECURITY HELPERS
// =========================================

function escapeHTML(value) {

    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


function escapeAttribute(value) {

    return String(value)
        .replace(
            /'/g,
            "\\'"
        );

}