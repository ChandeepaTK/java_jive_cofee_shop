// Festive Offer Message
const festiveMsg = document.getElementById('festiveOffer');
const festiveMonths = [0, 3, 11]; // January, April, December
const month = new Date().getMonth();

if (festiveMonths.includes(month)) {
  festiveMsg.innerText = "🎉 Enjoy 50% off this festive month!";
}

// Registration Validation
document.getElementById('registerForm').addEventListener('submit', function (e) {
  const username = document.getElementById('regUser').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPass').value;

  if (!username || !email || password.length < 6) {
    e.preventDefault();
    alert("Please enter valid details. Password must be at least 6 characters.");
  }
});

// Login Validation
document.getElementById('loginForm').addEventListener('submit', function (e) {
  const email = document.getElementById('logEmail').value.trim();
  const password = document.getElementById('logPass').value;

  if (!email || password.length < 6) {
    e.preventDefault();
    alert("Invalid login. Please check your email and password.");
  }
});

// Career Form Validation
document.getElementById('careerForm').addEventListener('submit', function (e) {
  const name = document.getElementById('careerName').value.trim();
  const email = document.getElementById('careerEmail').value.trim();
  const position = document.getElementById('careerPosition').value;

  if (!name || !email || !position) {
    e.preventDefault();
    alert("Please fill out all career form fields.");
  }
});
