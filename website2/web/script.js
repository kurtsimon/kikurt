$(document).ready(function () {
  // Toggle forms on login page
  $("#login-toggle").on("click", function () {
    $("#login-form").removeClass("hidden");
    $("#signup-form").addClass("hidden");
  });

  $("#signup-toggle").on("click", function () {
    $("#signup-form").removeClass("hidden");
    $("#login-form").addClass("hidden");
  });

  // Redirect after login/signup
  $("#login-form").on("submit", function (e) {
    e.preventDefault();
    window.location.href = "homepage.html";
  });

  $("#signup-form").on("submit", function (e) {
    e.preventDefault();
    window.location.href = "homepage.html";
  });

  // Homepage: redirect to order page
  $("#suprise-btn").on("dblclick", function () {
    window.location.href = "order/order.html";
  });

  // Order page: handle ice cream ordering
  $(".flavor-btn").on("click", function () {
    const flavor = $(this).data("flavor");
    $("#receipt").removeClass("hidden");
    $("#receipt-text").text(
      "Thank you for ordering " + flavor + " ice cream! 🍦\nPrice: Free"
    );

    // Reset theme
    $("body").removeClass(
      "theme-vanilla theme-chocolate theme-strawberry theme-mint"
    );

    // Apply theme
    switch (flavor.toLowerCase()) {
      case "vanilla":
        $("body").addClass("theme-vanilla");
        break;
      case "chocolate":
        $("body").addClass("theme-chocolate");
        break;
      case "strawberry":
        $("body").addClass("theme-strawberry");
        break;
      case "mint":
        $("body").addClass("theme-mint");
        break;
    }
  });

  // Close receipt
  $("#close-receipt").on("click", function () {
    $("#receipt").addClass("hidden");
  });
});
