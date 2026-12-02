var robeRent = 200;
var depositFees = {
  S: 800,
  M: 900,
  L: 1000,
  XL: 1100
};

function updateRobeCalculation() {
  var size = document.getElementById("size").value;
  var rentElement = document.getElementById("rent");
  var depositElement = document.getElementById("deposit");
  var totalElement = document.getElementById("total");

  if (size === "") {
    rentElement.innerHTML = "Rs 0";
    depositElement.innerHTML = "Rs 0";
    totalElement.innerHTML = "<b>Rs 0</b>";
    return;
  }

  var deposit = depositFees[size];
  var total = robeRent + deposit;

  rentElement.innerHTML = "Rs " + robeRent;
  depositElement.innerHTML = "Rs " + deposit;
  totalElement.innerHTML = "<b>Rs " + total + "</b>";
}

document.getElementById("size").addEventListener("change", updateRobeCalculation);
document.getElementById("calculatePrice").addEventListener("click", updateRobeCalculation);

function confirmDetails() {
  var msg = document.getElementById("confirmMsg");
  var summary = document.getElementById("summary");

  var name = document.getElementById("name").value.trim();
  var enroll = document.getElementById("enroll").value.trim();
  var degree = document.getElementById("degree").value;
  var cgpa = document.getElementById("cgpa").value;
  var attend = document.querySelector('input[name="attend"]:checked');
  var size = document.getElementById("size").value;
  var guestName = document.getElementById("gname").value.trim();
  var relation = document.getElementById("grelation").value;

  msg.className = "msg";
  summary.innerHTML = "";

  if (name === "" || enroll === "" || degree === "" || cgpa === "" || attend === null || size === "") {
    msg.innerHTML = "Please complete all required details before confirmation.";
    return;
  }

  if (Number(cgpa) < 0 || Number(cgpa) > 10) {
    msg.innerHTML = "CGPA should be between 0 and 10.";
    return;
  }

  if (attend.value === "No") {
    msg.innerHTML = "Only students who attend the ceremony can confirm the registration.";
    return;
  }

  var totalPayment = robeRent + depositFees[size];

  msg.className = "msg success";
  msg.innerHTML = "Registration confirmed. Please verify the details below.";

  summary.innerHTML =
    "<b>Name:</b> " + name + "<br>" +
    "<b>Enrollment No:</b> " + enroll + "<br>" +
    "<b>Degree:</b> " + degree + "<br>" +
    "<b>CGPA:</b> " + cgpa + "<br>" +
    "<b>Attendance:</b> " + attend.value + "<br>" +
    "<b>Robe Size:</b> " + size + "<br>" +
    "<b>Robe Rent:</b> Rs " + robeRent + "<br>" +
    "<b>Security Deposit:</b> Rs " + depositFees[size] + "<br>" +
    "<b>Total to Pay:</b> Rs " + totalPayment + "<br>" +
    "<b>Guest:</b> " + (guestName === "" ? "No guest" : guestName + " (" + relation + ")");
}
