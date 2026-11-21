// variables to store the data
var studentData = null;
var selectedSize = "";
var guests = [];
var rent = 200;

// deposit for each size
var depositFee = {
  S: 800,
  M: 900,
  L: 1000,
  XL: 1100
};

// ---------- 1. save registration details ----------
function saveDetails() {
  var name = document.getElementById("name").value;
  var enroll = document.getElementById("enroll").value;
  var degree = document.getElementById("degree").value;
  var cgpa = document.getElementById("cgpa").value;
  var attend = document.querySelector('input[name="attend"]:checked');
  var msg = document.getElementById("regMsg");

  msg.className = "msg";

  if (name == "" || enroll == "" || degree == "" || cgpa == "") {
    msg.innerHTML = "Please fill all the fields.";
    return;
  }

  if (cgpa < 0 || cgpa > 10) {
    msg.innerHTML = "CGPA should be between 0 and 10.";
    return;
  }

  if (attend == null) {
    msg.innerHTML = "Please select attendance.";
    return;
  }

  if (attend.value == "No") {
    msg.innerHTML = "Only students who attend can take a robe and guest pass.";
    return;
  }

  studentData = {
    name: name,
    enroll: enroll,
    degree: degree,
    cgpa: cgpa,
    attend: attend.value
  };

  msg.className = "msg success";
  msg.innerHTML = "Details saved!";
}

// ---------- 2. robe size and fee ----------
function calculateFee() {
  selectedSize = document.getElementById("size").value;

  if (selectedSize == "") {
    document.getElementById("rent").innerHTML = "Rs 0";
    document.getElementById("deposit").innerHTML = "Rs 0";
    document.getElementById("total").innerHTML = "<b>Rs 0</b>";
    return;
  }

  var deposit = depositFee[selectedSize];
  var total = rent + deposit;

  document.getElementById("rent").innerHTML = "Rs " + rent;
  document.getElementById("deposit").innerHTML = "Rs " + deposit;
  document.getElementById("total").innerHTML = "<b>Rs " + total + "</b>";
}

// ---------- 3. guest pass ----------
function addGuest() {
  var gname = document.getElementById("gname").value;
  var relation = document.getElementById("grelation").value;
  var msg = document.getElementById("guestMsg");

  msg.innerHTML = "";

  if (gname == "") {
    msg.innerHTML = "Please enter guest name.";
    return;
  }

  // max 2 guests only
  if (guests.length >= 2) {
    msg.innerHTML = "You can add only 2 guests.";
    return;
  }

  guests.push({ name: gname, relation: relation });
  document.getElementById("gname").value = "";
  showGuests();
}

function showGuests() {
  var list = document.getElementById("guestList");
  list.innerHTML = "";

  for (var i = 0; i < guests.length; i++) {
    list.innerHTML += "<li>" + guests[i].name + " (" + guests[i].relation + ")" +
      " <button onclick='removeGuest(" + i + ")'>Remove</button></li>";
  }
}

function removeGuest(index) {
  guests.splice(index, 1);
  showGuests();
}

// ---------- 5. confirm everything ----------
function confirmAll() {
  var msg = document.getElementById("confirmMsg");
  var summary = document.getElementById("summary");

  msg.className = "msg";
  summary.innerHTML = "";

  if (studentData == null) {
    msg.innerHTML = "Please save your details first (Step 1).";
    return;
  }

  if (selectedSize == "") {
    msg.innerHTML = "Please select a robe size (Step 2).";
    return;
  }

  var deposit = depositFee[selectedSize];
  var guestText = "No guests";

  if (guests.length > 0) {
    guestText = "";
    for (var i = 0; i < guests.length; i++) {
      guestText += guests[i].name + " (" + guests[i].relation + ")";
      if (i < guests.length - 1) {
        guestText += ", ";
      }
    }
  }

  msg.className = "msg success";
  msg.innerHTML = "Registration confirmed. See you at the ceremony!";

  summary.innerHTML =
    "<b>Name:</b> " + studentData.name + "<br>" +
    "<b>Enrollment No:</b> " + studentData.enroll + "<br>" +
    "<b>Degree:</b> " + studentData.degree + "<br>" +
    "<b>CGPA:</b> " + studentData.cgpa + "<br>" +
    "<b>Robe Size:</b> " + selectedSize + "<br>" +
    "<b>Total to Pay:</b> Rs " + (rent + deposit) + "<br>" +
    "<b>Guests:</b> " + guestText;
}
