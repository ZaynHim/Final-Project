// ===== Bookings page =====

function getExplorers() {
  const data = localStorage.getItem("frogquest_bookings");
  if (data === null) {
    return [];
  }
  return JSON.parse(data);
}

function saveExplorers(explorers) {
  localStorage.setItem("frogquest_bookings", JSON.stringify(explorers));
}

// shows a bootstrap alert and removes it after 3 seconds
function showAlert(containerId, message, type) {
  const container = document.getElementById(containerId);

  container.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `;

  setTimeout(function () {
    container.innerHTML = "";
  }, 3000);
}

const registerForm = document.getElementById("registerForm");

function renderTable() {
  const explorers = getExplorers();
  const tableBody = document.getElementById("explorersTableBody");
  const emptyMessage = document.getElementById("emptyMessage");

  document.getElementById("explorerCount").textContent = explorers.length + " explorers";

  if (explorers.length === 0) {
    emptyMessage.classList.remove("d-none");
  } else {
    emptyMessage.classList.add("d-none");
  }

  let rows = "";

  for (let i = 0; i < explorers.length; i++) {
    rows += `
      <tr>
        <td>${i + 1}</td>
        <td>${explorers[i].name}</td>
        <td>${explorers[i].email}</td>
        <td><span class="badge bg-moss">${explorers[i].trip}</span></td>
        <td>${explorers[i].date}</td>
        <td>${explorers[i].group}</td>
        <td>${explorers[i].level}</td>
        <td>
          <button class="btn btn-sm btn-outline-success me-1" onclick="editExplorer(${i})">Edit</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteExplorer(${i})">Delete</button>
        </td>
      </tr>
    `;
  }

  tableBody.innerHTML = rows;
}

function validateRegisterForm(name, email, trip, date, group, level) {
  if (name === "" || email === "" || trip === "" || date === "" || group === "" || level === "") {
    showAlert("alertBox", "Please fill in all the fields.", "danger");
    return false;
  }

  if (name.length < 3) {
    showAlert("alertBox", "Name must be at least 3 characters.", "danger");
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showAlert("alertBox", "That email doesn't look right.", "danger");
    return false;
  }

  if (isNaN(group) || Number(group) < 1 || Number(group) > 10) {
    showAlert("alertBox", "Group size has to be between 1 and 10 people.", "danger");
    return false;
  }

  return true;
}

function resetForm() {
  registerForm.reset();
  document.getElementById("explorerId").value = "";
  document.getElementById("formTitle").textContent = "New Booking";
  document.getElementById("saveBtn").textContent = "Save Booking";
  document.getElementById("cancelBtn").classList.add("d-none");
}

function handleRegisterSubmit(event) {
  event.preventDefault();

  // empty = new booking, a number = the row we are editing
  const index = document.getElementById("explorerId").value;

  const name = document.getElementById("explorerName").value.trim();
  const email = document.getElementById("explorerEmail").value.trim();
  const trip = document.getElementById("explorerTrip").value;
  const date = document.getElementById("explorerDate").value;
  const group = document.getElementById("explorerGroup").value;
  const level = document.getElementById("explorerLevel").value;

  if (validateRegisterForm(name, email, trip, date, group, level) === false) {
    return;
  }

  const explorer = {
    name: name,
    email: email,
    trip: trip,
    date: date,
    group: Number(group),
    level: level
  };

  const explorers = getExplorers();

  if (index === "") {
    explorers.push(explorer);
    showAlert("alertBox", "You're booked, " + name + ". See you at the pond!", "success");
  } else {
    explorers[index] = explorer;
    showAlert("alertBox", "Booking updated.", "success");
  }

  saveExplorers(explorers);
  resetForm();
  renderTable();
}

function editExplorer(index) {
  const explorers = getExplorers();
  const explorer = explorers[index];

  document.getElementById("explorerId").value = index;
  document.getElementById("explorerName").value = explorer.name;
  document.getElementById("explorerEmail").value = explorer.email;
  document.getElementById("explorerTrip").value = explorer.trip;
  document.getElementById("explorerDate").value = explorer.date;
  document.getElementById("explorerGroup").value = explorer.group;
  document.getElementById("explorerLevel").value = explorer.level;

  document.getElementById("formTitle").textContent = "Edit Booking";
  document.getElementById("saveBtn").textContent = "Save Changes";
  document.getElementById("cancelBtn").classList.remove("d-none");

  registerForm.scrollIntoView();
}

function deleteExplorer(index) {
  if (confirm("Cancel this booking?") === false) {
    return;
  }

  const explorers = getExplorers();
  explorers.splice(index, 1);
  saveExplorers(explorers);

  // row numbers change after a delete, so leave edit mode
  resetForm();
  renderTable();
  showAlert("alertBox", "Booking cancelled.", "warning");
}

// adds 3 example bookings the first time the page is opened
function addSampleExplorers() {
  if (localStorage.getItem("frogquest_bookings") !== null) {
    return;
  }

  const samples = [
    { name: "Raneem", email: "raneem@sdkjordan.com", trip: "Night Pond Walk", date: "2026-12-04", group: 2, level: "Beginner" },
    { name: "Sewar Shorman", email: "sewar@sdkjordan.com", trip: "Wetland Day Trip", date: "2026-12-05", group: 3, level: "Intermediate" },
    { name: "Zayn Momany", email: "zayn@frogquest.com", trip: "Azraq Oasis Expedition", date: "2026-12-12", group: 1, level: "Expert" }
  ];

  saveExplorers(samples);
}

// ===== Contact page =====

const contactForm = document.getElementById("contactForm");

function handleContactSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const subject = document.getElementById("contactSubject").value;
  const message = document.getElementById("contactMessage").value.trim();

  if (name === "" || email === "" || subject === "" || message === "") {
    showAlert("contactAlert", "Please fill in all the fields.", "danger");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showAlert("contactAlert", "That email doesn't look right.", "danger");
    return;
  }

  if (message.length < 10) {
    showAlert("contactAlert", "Your message is too short, write at least 10 characters.", "danger");
    return;
  }

  const data = localStorage.getItem("frogquest_messages");
  let messages = [];
  if (data !== null) {
    messages = JSON.parse(data);
  }

  messages.push({
    name: name,
    email: email,
    subject: subject,
    message: message,
    date: new Date().toLocaleDateString()
  });
  localStorage.setItem("frogquest_messages", JSON.stringify(messages));

  showAlert("contactAlert", "Thanks " + name + ", got it. I'll get back to you soon.", "success");
  contactForm.reset();
}

// this file is linked in more than one page, so check the form exists first
if (registerForm !== null) {
  addSampleExplorers();
  renderTable();
  registerForm.addEventListener("submit", handleRegisterSubmit);
  document.getElementById("cancelBtn").addEventListener("click", resetForm);
}

if (contactForm !== null) {
  contactForm.addEventListener("submit", handleContactSubmit);
}