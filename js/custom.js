/*---------------------------------------------------------------------
    File Name: custom.js
    Description: Core interactive scripts for Brandon Skateboarding
---------------------------------------------------------------------*/

(function ($) {
  "use strict";

  /* Preloader */
  $(window).on("load", function () {
    $(".loader_bg").fadeOut(350);
  });

  // Fallback in case load event already fired or takes too long
  setTimeout(function () {
    $(".loader_bg").fadeOut(350);
  }, 1200);

  /* Bootstrap Tooltips */
  $(function () {
    if ($.fn.tooltip) {
      $('[data-toggle="tooltip"]').tooltip();
    }
  });

  /* Side Navigation Panel */
  window.openNav = function () {
    var panel = document.getElementById("mySidepanel");
    var btn = document.querySelector(".openbtn");
    if (panel) {
      panel.style.width = "260px";
      panel.setAttribute("aria-hidden", "false");
    }
    if (btn) {
      btn.setAttribute("aria-expanded", "true");
    }
  };

  window.closeNav = function () {
    var panel = document.getElementById("mySidepanel");
    var btn = document.querySelector(".openbtn");
    if (panel) {
      panel.style.width = "0";
      panel.setAttribute("aria-hidden", "true");
    }
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
    }
  };

  // Close sidepanel on Escape key or clicking outside
  $(document).on("keydown", function (e) {
    if (e.key === "Escape") {
      window.closeNav();
      $("#loginModal").modal("hide");
    }
  });

  $(document).on("click", function (e) {
    var panel = document.getElementById("mySidepanel");
    var openBtn = document.querySelector(".openbtn");
    if (
      panel &&
      panel.style.width &&
      panel.style.width !== "0px" &&
      !panel.contains(e.target) &&
      openBtn &&
      !openBtn.contains(e.target)
    ) {
      window.closeNav();
    }
  });

  /* Contact Form Validation & Submission */
  $(document).on("submit", "#request", function (e) {
    e.preventDefault();
    var $form = $(this);
    var name = $.trim($form.find('[name="Name"]').val());
    var phone = $.trim($form.find('[name="Phone Number"]').val());
    var email = $.trim($form.find('[name="Email"]').val());
    var message = $.trim($form.find('[name="Message"]').val());
    var $feedback = $form.find(".form-feedback");

    if (!$feedback.length) {
      $feedback = $('<div class="form-feedback" role="status" aria-live="polite"></div>');
      $form.append($feedback);
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !phone || !email || !message) {
      $feedback
        .removeClass("success")
        .addClass("error")
        .html('<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Please fill in all required fields before submitting.');
      return;
    }

    if (!emailPattern.test(email)) {
      $feedback
        .removeClass("success")
        .addClass("error")
        .html('<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Please enter a valid email address.');
      return;
    }

    $feedback
      .removeClass("error")
      .addClass("success")
      .html(
        '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> Thank you, ' +
          $("<div>").text(name).html() +
          "! Your message has been received. Our coaching team will get back to you shortly."
      );
    $form[0].reset();
  });

  /* Member Login Form */
  $(document).on("submit", "#loginForm", function (e) {
    e.preventDefault();
    var $form = $(this);
    var email = $.trim($form.find('[name="loginEmail"]').val());
    var password = $.trim($form.find('[name="loginPassword"]').val());
    var $feedback = $form.find(".login-feedback");

    if (!email || !password) {
      $feedback
        .removeClass("success")
        .addClass("error")
        .html('<i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Please enter both your email and password.');
      return;
    }

    $feedback
      .removeClass("error")
      .addClass("success")
      .html('<i class="fa-solid fa-circle-check" aria-hidden="true"></i> Welcome back! Redirecting to your student dashboard...');

    setTimeout(function () {
      $("#loginModal").modal("hide");
      $form[0].reset();
      $feedback.removeClass("success error").empty();
    }, 1200);
  });

  /* Back to Top Button */
  var $backToTop = $("#backToTop");
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 350) {
      $backToTop.addClass("visible");
    } else {
      $backToTop.removeClass("visible");
    }
  });

  $backToTop.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 450);
  });
})(jQuery);
