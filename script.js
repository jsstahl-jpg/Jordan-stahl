// Ensure the code runs only after the DOM is fully loaded
$(document).ready(function() {

  /* =======================================
     1. Toggling Visibility (experience.html)
        - Uses slideToggle() for a smooth reveal/hide effect
     ======================================= */

  // Find all job details sections and initially hide them.
  $('.job-card .job-details').hide().prev('.job-header-toggle').find('.toggle-icon').addClass('rotated');

  // Attach a click and keypress event listener to the job-header-toggle div for accessibility
  $('.job-header-toggle').on('click keypress', function(e) {
    // Check for Enter (13) or Spacebar (32) press for keyboard accessibility
    if (e.type === 'click' || (e.type === 'keypress' && (e.which === 13 || e.which === 32))) {
      e.preventDefault(); // Prevent default action for keypress

      // Find the sibling job-details list and toggle its visibility
      var $details = $(this).next('.job-details');
      $details.slideToggle(300); // 300ms animation duration

      // Find the toggle icon and rotate it
      var $icon = $(this).find('.toggle-icon');
      $icon.toggleClass('rotated'); // CSS handles the rotation

      // Update ARIA attribute for accessibility
      var isExpanded = $(this).attr('aria-expanded') === 'true';
      $(this).attr('aria-expanded', !isExpanded);
    }
  });


  /* ===========================================
     2. Real-time Form Validation (contact.html)
        - Validates Email in real-time
        - Validates all fields on submission
     =========================================== */

  var $nameInput = $('#name');
  var $emailInput = $('#email');
  var $messageInput = $('#message');
  var $emailError = $('#email-error');
  var $successMessage = $('#success-message');
  // Simple regex for email validation
  var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

  // Initial state setup for contact form elements
  $emailError.hide();
  $successMessage.hide();

  // Function to check email validity
  function validateEmail() {
    var email = $emailInput.val().trim();
    var isValid = emailPattern.test(email);

    if (email.length > 0 && !isValid) {
      $emailInput.addClass('input-error');
      $emailError.slideDown(200);
      return false;
    } else {
      $emailInput.removeClass('input-error');
      $emailError.slideUp(200);
      return true;
    }
  }

  // Real-time validation for email input on keyup/change
  $emailInput.on('input propertychange', validateEmail);

  // Form Submission Validation
  $('#contactForm').on('submit', function(e) {
    e.preventDefault(); // Stop the default form submission

    // Assume valid until proven otherwise
    var formIsValid = true;

    // Check Name and Message for emptiness
    if ($nameInput.val().trim() === '') {
      $nameInput.addClass('input-error');
      formIsValid = false;
    } else {
      $nameInput.removeClass('input-error');
    }

    if ($messageInput.val().trim() === '') {
      $messageInput.addClass('input-error');
      formIsValid = false;
    } else {
      $messageInput.removeClass('input-error');
    }

    // Check Email validation
    if (!validateEmail()) {
      formIsValid = false;
    }

    // If all fields are valid, simulate submission success
    if (formIsValid) {
      // Hide any potential errors
      $emailError.slideUp(200);

      // Show success message with a fade effect
      $successMessage.fadeIn(400);

      // Optionally, clear the form after a delay
      setTimeout(function() {
        $('#contactForm')[0].reset(); // Reset the native HTML form
        $successMessage.fadeOut(400);
        // Remove error classes from inputs after reset
        $('.contact-form input, .contact-form textarea').removeClass('input-error');
      }, 3000); // Clear message after 3 seconds

    } else {
      // If validation failed, ensure the success message is hidden
      $successMessage.hide();
    }
  });
});