// script.js
// Nancy Thummar - Adriana Cruz - Paola Assis

document.addEventListener("DOMContentLoaded", function () {

    // changes time into minutes for hours validation
    function minutes(timeStr) {
        if (!timeStr) return null;
        var part = timeStr.split(":");
        var hour = parseInt(part[0], 10);
        var min = parseInt(part[1], 10);
        return hour * 60 + min;
    }

    // Store schedule
    var schedule = {
        0: { open: "9:00", close: "15:00", labelOpen: "9:00 AM", labelClose: "3:00 PM" }, // Sunday
        1: { open: null, close: null, labelOpen: "Closed", labelClose: "Closed" }, // Monday
        2: { open: "7:00", close: "14:00", labelOpen: "7:00 AM", labelClose: "2:00 PM" }, // Tuesday
        3: { open: "7:00", close: "14:00", labelOpen: "7:00 AM", labelClose: "2:00 PM" }, // Wednesday
        4: { open: "7:00", close: "14:00", labelOpen: "7:00 AM", labelClose: "2:00 PM" }, // Thursday
        5: { open: "7:00", close: "14:00", labelOpen: "7:00 AM", labelClose: "2:00 PM" }, // Friday
        6: { open: "9:00", close: "15:00", labelOpen: "9:00 AM", labelClose: "3:00 PM" } // Saturday
    };

    // For the email format validation
    var emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;


    // RESERVATION FORM
    var reservation_form = document.getElementById("reservationform");

    if (reservation_form) {
        reservation_form.addEventListener("submit", function (event) {

            var name_value = document.getElementById("reservename").value.trim();
            var email_value = document.getElementById("reserveemail").value.trim();
            var phone_value = document.getElementById("reservephone").value.trim();
            var date_value = document.getElementById("reservedate").value;
            var time_value = document.getElementById("reservetime").value;
            var guest_value = document.getElementById("reserveguests").value;
            var notes_value = document.getElementById("reservenotes").value.trim();

            // Name validation
            if (name_value == "") {
                alert("Name is required.");
                event.preventDefault();
                return;
            } else if (/\d/.test(name_value)) {
                alert("Name cannot contain numbers.");
                event.preventDefault();
                return;
            } else if (name_value.charAt(0) !== name_value.charAt(0).toUpperCase()) {
                alert("The first letter of the name must be uppercase.");
                event.preventDefault();
                return;
            }

            // Email Validation
            if (email_value == "") {
                alert("Please enter your email.");
                event.preventDefault();
                return;
            } else if (!emailPattern.test(email_value)) {
                alert("Please enter a valid email address (e.g. user@example.com).");
                event.preventDefault();
                return;
            }

            // Phone Validation
            if (phone_value == "") {
                alert("Please enter your phone number.");
                event.preventDefault();
                return;
            }
            if (!/^\d{10,}$/.test(phone_value)) {
                alert("Phone number must contain only digits and be at least 10 digits.");
                event.preventDefault();
                return;
            }

            // Date and time validation
            if (!date_value) {
                alert("Please choose a reservation date.");
                event.preventDefault();
                return;
            }
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            var res_date = new Date(date_value);
            if (res_date < today) {
                alert("Please enter a valid date.");
                event.preventDefault();
                return;
            }

            if (!time_value) {
                alert("Please choose a reservation time.");
                event.preventDefault();
                return;
            }
            var t = time_value.split(":");
            var hour = parseInt(t[0], 10);
            var minute = parseInt(t[1], 10);
            if (isNaN(hour)) {
                alert("Please enter a valid time.");
                event.preventDefault();
                return;
            }

            // validation for monday's reservations
            var day = res_date.getUTCDay();
            var s = schedule[day];
            if (!s || s.open === null) {
                alert("We are closed on that day. Please pick another date.");
                event.preventDefault();
                return;
            }

            // Validation for reservations during working days
            var time_min = hour * 60 + minute;
            var open_min = minutes(s.open);
            var close_min = minutes(s.close);
            if (time_min < open_min || time_min >= close_min) {
                alert("Time must be during open hours: " + s.labelOpen + " to " + s.labelClose + ".");
                event.preventDefault();
                return;
            }

            // Guests validation
            if (guest_value == "") {
                alert("Please enter number of guests.");
                event.preventDefault();
                return;
            }
            var g = parseInt(guest_value, 10);
            if (isNaN(g) || g < 1 || g > 6) {
                alert("Guests must be between 1 and 6.");
                event.preventDefault();
                return;
            }

            // Special request validations
            if (notes_value.length > 300) {
                alert("Special requests must be under 300 characters.");
                event.preventDefault();
                return;
            }

            // all validations pass
            event.preventDefault();
            alert("Thank you! Your reservation request has been submitted.");
            reservation_form.reset();
        });
    }

    // WORKING HOURS VALIDATION
    var openStatus = document.getElementById("openStatus");

    if (openStatus) {
        var now = new Date();
        var day = now.getUTCDay();
        var total_min = now.getHours() * 60 + now.getMinutes();

        var s = schedule[day];
        var msg;
        var openf = false;

        if (!s || s.open == null) {
            // Results for mondays
            msg = "We are currently <strong>CLOSED</strong>! <br> Today we are closed all day.";
        } else {
            var open_min = minutes(s.open);
            var close_min = minutes(s.close);

            if (total_min >= open_min && total_min < close_min) {
                // Message when it is open
                openf = true;
                msg = "We are currently <strong>OPEN</strong>!<br> Today's hours: " + s.labelOpen + " to " + s.labelClose + ".";
            } else if (total_min < open_min) {
                // Message when it is closed, but will open 
                msg = "We are currently <strong>CLOSED</strong>!<br>We will open today at " + s.labelOpen + ".<br> Today's hours: " + s.labelOpen + " to " + s.labelClose + ".";
            } else {
                // Message when it is closed for the day
                msg = "We are currently <strong>CLOSED</strong>! <br> We closed at " + s.labelClose + " today.";
            }
        }
        openStatus.innerHTML = msg;
        if (openf) {
            openStatus.classList.remove("status-closed");
        } else {
            openStatus.classList.add("status-closed");
        }
    }

    // CONTACT FORM VALIDATION
    var contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            var name_value = document.getElementById("contact_name").value.trim();
            var email_value = document.getElementById("contact_email").value.trim();
            var subject_value = document.getElementById("contact_subject").value.trim();
            var message_value = document.getElementById("contact_message").value.trim();

            // Name validation
            if (name_value == "") {
                alert("Please enter your name.");
                event.preventDefault();
                return;
            }
            if (/\d/.test(name_value)) {
                alert("Name cannot contain numbers.");
                event.preventDefault();
                return;
            }
            if (name_value.charAt(0) !== name_value.charAt(0).toUpperCase()) {
                alert("The first letter of the name must be uppercase.");
                event.preventDefault();
                return;
            }

            // Email validation
            if (email_value == "") {
                alert("Please enter your email.");
                event.preventDefault();
                return;
            } else if (!emailPattern.test(email_value)) {
                alert("Please enter a valid email address (e.g., user@example.com).");
                event.preventDefault();
                return;
            }

            // Subject validation
            if (subject_value == "") {
                alert("Please enter a subject.");
                event.preventDefault();
                return;
            }

            // Message validation
            if (message_value == "") {
                alert("Please enter your message.");
                event.preventDefault();
                return;
            }
            if (message_value.length > 300) {
                alert("Messages must be under 300 characters.");
                event.preventDefault();
                return;
            }
            alert("Thank you! Your message has been sent.");
            contactForm.reset();
        });
    }
});
