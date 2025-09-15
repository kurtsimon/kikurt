$(document).ready(function () {
  // Toggle forms
  $("#login-toggle").click(function () {
    $("#login-form").addClass("active");
    $("#signup-form").removeClass("active");
  });

  $("#signup-toggle").click(function () {
    $("#signup-form").addClass("active");
    $("#login-form").removeClass("active");
  });

  // Handle login
  $("#login-form").submit(function (e) {
    e.preventDefault();
    alert("Login successful!");
    // ...existing code...
window.location.href = "../homepage.html"; // Redirect to site homepage
// ...existing code...
  });

  // Handle signup
  $("#signup-form").submit(function (e) {
    e.preventDefault();
    alert("Account created!");
   // ...existing code...
window.location.href = "../homepage.html"; // Redirect to site homepage
// ...existing code...
  });
});
