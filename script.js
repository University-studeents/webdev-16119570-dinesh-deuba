// 1. Open and close the mobile menu
let menuButton = document.getElementById("menuButton");
let navLinks = document.getElementById("navLinks");
menuButton.addEventListener("click", function() {
    navLinks.classList.toggle("show");
    let isOpen = navLinks.classList.contains("show");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});
// Close the mobile menu after clicking a link
let links = document.querySelectorAll(".nav-links a");
links.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// 2. Search for community events
let searchEvent = document.getElementById("searchEvent");
let eventCards = document.querySelectorAll(".event-card");
let noEvents = document.getElementById("noEvents");
searchEvent.addEventListener("input", function() {
    let searchText = searchEvent.value.toLowerCase();
    let visibleEvents = 0;
    eventCards.forEach(function(card) {
        let eventText = card.textContent.toLowerCase();
        if (eventText.includes(searchText)) {
            card.style.display = "block";
            visibleEvents++;
        } else {
            card.style.display = "none";
        }
    });
    noEvents.classList.toggle("hidden", visibleEvents !== 0);
});

// 3. Choose an activity from its card
let eventButtons = document.querySelectorAll(".event-button");
let activity = document.getElementById("activity");
eventButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        activity.value = button.getAttribute("data-event");
        document.getElementById("booking").scrollIntoView({behavior: "smooth"});
        activity.focus();
    });
});

// 4. Demonstration booking form (no data is sent or stored)
let bookingForm = document.getElementById("bookingForm");
let bookingMessage = document.getElementById("bookingMessage");
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("fullName").value;
    let selectedActivity = activity.value;
    bookingMessage.textContent = "Thank you, " + name + "! Your demo booking request for " + selectedActivity + " has been recorded on this page only. No real booking has been made.";
    bookingForm.reset();
});

// 5. Demonstration contact form (no data is sent or stored)
let contactForm = document.getElementById("contactForm");
let contactResult = document.getElementById("contactResult");
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("contactName").value;
    contactResult.textContent = "Thank you, " + name + "! This is a demonstration form. Your message has not been sent.";
    contactForm.reset();
});
