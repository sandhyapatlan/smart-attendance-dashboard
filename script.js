// ---------- Elements ----------
const loginForm = document.getElementById('loginForm');
const loginPage = document.getElementById('login-page');
const dashboardPage = document.getElementById('dashboard-page');
const logoutBtn = document.getElementById('logoutBtn');
const resetBtn = document.getElementById('resetBtn');
const tableBody = document.querySelector("#attendance-table tbody");
const currentDateEl = document.getElementById('currentDate');
const totalPresentEl = document.getElementById('totalPresent');
const totalAbsentEl = document.getElementById('totalAbsent');
const totalLateEl = document.getElementById('totalLate');
const datePicker = document.getElementById('datePicker');

// ---------- 8 Students Data ----------
const students = [
  { name: "Sandhya Rajput", roll: "B101", pic: "https://i.pravatar.cc/40?img=1" },
  { name: "Rahul Sharma", roll: "B102", pic: "https://i.pravatar.cc/40?img=2" },
  { name: "Neha Singh", roll: "B103", pic: "https://i.pravatar.cc/40?img=3" }, // Absent
  { name: "Amit Verma", roll: "B104", pic: "https://i.pravatar.cc/40?img=4" },
  { name: "Priya Mehra", roll: "B105", pic: "https://i.pravatar.cc/40?img=5" },
  { name: "Vikram Singh", roll: "B106", pic: "https://i.pravatar.cc/40?img=6" }, // Late
  { name: "Ananya Joshi", roll: "B107", pic: "https://i.pravatar.cc/40?img=7" },
  { name: "Karan Mehta", roll: "B108", pic: "https://i.pravatar.cc/40?img=8" }   // Late
];

// ---------- Display Date/Time ----------
function displayDate() {
  const today = new Date();
  currentDateEl.innerText = `Today: ${today.toDateString()} ${today.toLocaleTimeString()}`;
  datePicker.valueAsDate = today;
}

// ---------- Login ----------
loginForm.addEventListener('submit', function(e){
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if(username === "admin" && password === "admin123"){
    loginPage.style.display = "none";
    dashboardPage.style.display = "block";
    displayDate();
    loadStudents();
  } else {
    document.getElementById('error').innerText = "Invalid username or password!";
  }
});

// ---------- Load Students ----------
function loadStudents() {
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const tr = document.createElement('tr');
    tr.classList.add('absent-row'); // default

    tr.innerHTML = `
      <td><img src="${student.pic}" class="profile-pic" alt="Profile"></td>
      <td>${student.roll}</td>
      <td>${student.name}</td>
      <td class="status absent">Absent</td>
      <td><button class="mark-btn green-btn">Mark Present</button></td>
    `;
    tableBody.appendChild(tr);
  });

  addMarkFunctionality();
  updateSummary();
}

// ---------- Mark Present / Late / Absent Functionality ----------
function addMarkFunctionality() {
  const markButtons = document.querySelectorAll(".mark-btn");
  markButtons.forEach((btn, index) => {
    btn.addEventListener("click", function() {
      const row = btn.closest("tr");
      const statusCell = row.querySelector(".status");

      if(index === 2){ 
        // Neha Singh → Absent
        statusCell.textContent = "Absent ❌";
        statusCell.classList.remove("absent","present","late");
        statusCell.classList.add("absent");
        row.className = "absent-row";
        btn.disabled = true;
      } else if(index === 5 || index === 7){
        // Vikram Singh & Karan Mehta → Late
        statusCell.textContent = "Late ⏰";
        statusCell.classList.remove("absent","present","late");
        statusCell.classList.add("late");
        row.className = "late-row";
        btn.disabled = true;
      } else {
        // Rest → Present
        statusCell.textContent = "Present ✅";
        statusCell.classList.remove("absent","present","late");
        statusCell.classList.add("present");
        row.className = "present-row";
        btn.disabled = true;
      }

      updateSummary();
    });
  });
}

// ---------- Update Summary ----------
function updateSummary() {
  const total = students.length;
  const presentCount = document.querySelectorAll(".status.present").length;
  const lateCount = document.querySelectorAll(".status.late").length;
  const absentCount = document.querySelectorAll(".status.absent").length;
  totalPresentEl.innerText = presentCount;
  totalLateEl.innerText = lateCount;
  totalAbsentEl.innerText = absentCount;
}

// ---------- Reset ----------
resetBtn.addEventListener('click', function(){
  loadStudents();
});

// ---------- Logout ----------
logoutBtn.addEventListener('click', function(){
  dashboardPage.style.display = "none";
  loginPage.style.display = "block";
  loginForm.reset();
});