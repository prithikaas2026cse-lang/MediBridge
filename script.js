
// Show splash screen and then open homepage

window.addEventListener("load", function () {

    const splash = document.getElementById("splash");
    const website = document.getElementById("mainWebsite");

    setTimeout(function () {
        splash.classList.add("hide");
        website.classList.add("show");
    }, 2200);

});

// Temporary login message
// We will create the actual login page in the next step.

function showLoginMessage() {
    alert("Welcome to MediBridge! Login and registration will be available soon.");
}

// Dashboard notification demo

function showNotifications() {
    alert(
        "MediBridge Notifications\n\n" +
        "1. Your medical record section is ready.\n" +
        "2. Remember to keep your health information updated.\n" +
        "3. Your digital QR feature is coming soon."
    );
}

// Smart Medical Information Finder demo


const sampleRecords = [
    {
        name: "Blood Test Report",
        date: "15 November 2026",
        keywords: ["blood", "sugar", "glucose"],
        reason: "Contains blood and glucose-related information."
    },
    {
        name: "Ultrasound Report",
        date: "20 November 2026",
        keywords: ["ultrasound", "scan", "abdomen", "stomach"],
        reason: "Contains ultrasound scan information."
    },
    {
        name: "Prescription Report",
        date: "25 November 2026",
        keywords: ["medicine", "prescription", "doctor", "tablet"],
        reason: "Contains prescription-related information."
    },
    {
        name: "Heart Checkup Report",
        date: "28 November 2026",
        keywords: ["heart", "cardiac", "ecg", "chest"],
        reason: "Contains heart checkup information."
    }
];

function searchRecords(event) {
    event.preventDefault();

    const concern = document.getElementById("healthConcern")
        .value.trim().toLowerCase();

    const message = document.getElementById("searchMessage");
    const results = document.getElementById("searchResults");

    if (concern === "") {
        message.textContent = "Please enter something to search.";
        results.innerHTML = "";
        return;
    }

    const matchedRecords = sampleRecords.filter(function(record) {
        return record.name.toLowerCase().includes(concern) ||
            record.keywords.some(function(keyword) {
                return keyword.includes(concern) ||
                    concern.includes(keyword);
            });
    });

    message.textContent = "Search completed!";
    results.innerHTML = "";

    if (matchedRecords.length === 0) {
        results.textContent = "No matching sample records found.";
        return;
    }

    matchedRecords.forEach(function(record) {
        const card = document.createElement("div");
        card.className = "record-card";

        const heading = document.createElement("h3");
        heading.textContent = record.name;

        const date = document.createElement("p");
        date.textContent = "Date: " + record.date;

        const reason = document.createElement("p");
        reason.textContent = "Why it matched: " + record.reason;

        card.appendChild(heading);
        card.appendChild(date);
        card.appendChild(reason);

        results.appendChild(card);
    });
}


// QR demo

function showQRMessage() {
    alert(
        "Your MediBridge Health QR feature will be available soon.\n\n" +
        "Your QR will only share information you authorize."
    );
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (email.trim() === "" || password.trim() === "") {
        alert("Please enter both email and password.");
        return;
    }

    // Demo login only — not real authentication
    window.location.href = "dashboard.html";
}
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (email.trim() === "" || password.trim() === "") {
        alert("Please enter both email and password.");
        return;
    }

    // Demo login only
    window.location.href = "dashboard.html";
}

function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    alert("Registration demo successful! Welcome to MediBridge.");

    window.location.href = "dashboard.html";
}

function uploadMedicalFile() {

    const fileInput = document.getElementById("medicalFile");
    const message = document.getElementById("uploadMessage");

    const file = fileInput.files[0];

    if (!file) {
        message.textContent = "Please select a medical report first.";
        return;
    }

    const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {
        message.textContent = "Please select a PDF, JPG or PNG file.";
        return;
    }

    message.textContent =
        "Selected successfully: " + file.name;

    alert("Your sample report has been selected successfully!");

}

let uploadedFiles = [];

function uploadMedicalFile() {
    const fileInput = document.getElementById("medicalFile");
    const message = document.getElementById("uploadMessage");
    const records = document.getElementById("uploadedRecords");

    const file = fileInput.files[0];

    if (!file) {
        message.textContent = "Please select a report first.";
        return;
    }

    const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {
        message.textContent = "Please select a PDF, JPG or PNG file.";
        return;
    }

    uploadedFiles.push(file);

    const card = document.createElement("div");
    card.className = "record-card";

    const heading = document.createElement("h3");
    heading.textContent = file.name;

    const details = document.createElement("p");
    details.textContent =
        "File type: " + file.type;

    const status = document.createElement("p");
    status.textContent = "Status: Added to this session";

    card.appendChild(heading);
    card.appendChild(details);
    card.appendChild(status);

    records.appendChild(card);

    message.textContent = "Report added successfully!";

    fileInput.value = "";
}

function generateHealthQR() {
    const qrBox = document.getElementById("qrCode");
    const message = document.getElementById("qrMessage");

    qrBox.innerHTML = "";

    if (typeof QRCode === "undefined") {
        message.textContent = "QR library could not load. Check your internet connection.";
        return;
    }

    // Demo QR only: contains no personal or medical information.
    const demoLink = window.location.origin + "/demo-health-access.html";

    new QRCode(qrBox, {
        text: demoLink,
        width: 160,
        height: 160
    });

    message.textContent = "Your demonstration QR code is ready!";
}

function prepareDoctorSummary() {
    const patient = document.getElementById("patientName").value.trim();
    const doctor = document.getElementById("doctorName").value.trim();
    const reason = document.getElementById("visitReason").value.trim();

    const blood = document.getElementById("bloodReport").checked;
    const scan = document.getElementById("scanReport").checked;
    const prescription = document.getElementById("prescription").checked;

    const output = document.getElementById("doctorSummary");

    if (patient === "" || doctor === "" || reason === "") {
        output.textContent = "Please fill in all details.";
        return;
    }

    let selectedRecords = [];

    if (blood) selectedRecords.push("Blood Test Report");
    if (scan) selectedRecords.push("Scan Report");
    if (prescription) selectedRecords.push("Prescription Report");

    if (selectedRecords.length === 0) {
        output.textContent = "Please select at least one record.";
        return;
    }

    output.innerHTML = `
        <div class="record-card">
            <h3>Doctor Visit Summary</h3>
            <p>Patient: ${escapeHTML(patient)}</p>
            <p>Doctor: ${escapeHTML(doctor)}</p>
            <p>Reason: ${escapeHTML(reason)}</p>
            <h4>Selected Records</h4>
            <p>${selectedRecords.map(escapeHTML).join(", ")}</p>
            <p>Status: Summary prepared successfully.</p>
        </div>
    `;
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

function saveEmergencyInfo() {
    const name = document.getElementById("emergencyName").value.trim();
    const contact = document.getElementById("emergencyContact").value.trim();
    const phone = document.getElementById("emergencyPhone").value.trim();
    const notes = document.getElementById("emergencyNotes").value.trim();

    const result = document.getElementById("emergencyResult");

    if (name === "" || contact === "" || phone === "") {
        result.textContent = "Please complete the required fields.";
        return;
    }

    result.innerHTML = `
        <div class="record-card">
            <h3>Emergency Summary</h3>
            <p>Patient Name: ${escapeHTML(name)}</p>
            <p>Emergency Contact: ${escapeHTML(contact)}</p>
            <p>Contact Number: ${escapeHTML(phone)}</p>
            <p>Medical Notes: ${escapeHTML(notes || "Not provided")}</p>
            <p>Status: Summary prepared successfully.</p>
        </div>
    `;
}

let familyMembers = [];

function addFamilyMember() {

    const name = document.getElementById("familyName").value.trim();
    const relation = document.getElementById("familyRelation").value;
    const list = document.getElementById("familyList");

    if (name === "" || relation === "") {
        alert("Please enter the name and select a relationship.");
        return;
    }

    familyMembers.push({
        name: name,
        relation: relation
    });

    list.innerHTML = "";

    familyMembers.forEach(function(member) {

        const card = document.createElement("div");
        card.className = "record-card";

        const heading = document.createElement("h3");
        heading.textContent = member.name;

        const details = document.createElement("p");
        details.textContent = "Relationship: " + member.relation;

        card.appendChild(heading);
        card.appendChild(details);

        list.appendChild(card);
    });

    document.getElementById("familyName").value = "";
    document.getElementById("familyRelation").value = "";
}
let timelineEvents = [];

function addTimelineEvent() {
    const title = document.getElementById("timelineTitle").value.trim();
    const date = document.getElementById("timelineDate").value;
    const description = document.getElementById("timelineDescription").value.trim();

    const list = document.getElementById("timelineList");

    if (title === "" || date === "") {
        alert("Please enter the event title and date.");
        return;
    }

    timelineEvents.push({
        title: title,
        date: date,
        description: description
    });

    timelineEvents.sort(function(a, b) {
        return new Date(b.date) - new Date(a.date);
    });

    list.innerHTML = "";

    timelineEvents.forEach(function(event) {
        const card = document.createElement("div");
        card.className = "record-card";

        const heading = document.createElement("h3");
        heading.textContent = event.title;

        const eventDate = document.createElement("p");
        eventDate.textContent = "Date: " + event.date;

        const details = document.createElement("p");
        details.textContent = event.description || "No description provided.";

        card.appendChild(heading);
        card.appendChild(eventDate);
        card.appendChild(details);

        list.appendChild(card);
    });

    document.getElementById("timelineTitle").value = "";
    document.getElementById("timelineDate").value = "";
    document.getElementById("timelineDescription").value = "";
}
function addDemoNotification() {
    const list = document.getElementById("notificationList");

    const card = document.createElement("div");
    card.className = "record-card";

    const heading = document.createElement("h3");
    heading.textContent = "New Activity";

    const message = document.createElement("p");
    message.textContent = "Your MediBridge dashboard has a new demo update.";

    const time = document.createElement("p");
    time.textContent = "Just now";

    card.appendChild(heading);
    card.appendChild(message);
    card.appendChild(time);

    list.prepend(card);
}
