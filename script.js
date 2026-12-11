
/* =========================
   LUXE BEAUTY - JAVASCRIPT
========================= */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("open");

    menuToggle.textContent =
        navbar.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});


// GALLERY FILTER

const filterButtons = document.querySelectorAll(".filter");
const galleryImages = document.querySelectorAll(".gallery-grid img");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        galleryImages.forEach(image => {
            const matches =
                category === "all" ||
                image.dataset.category === category;

            image.classList.toggle("hidden", !matches);
        });
    });
});


// TESTIMONIAL SLIDER

const reviews = [
    {
        text: "Amazing experience! The staff was professional and my skin feels wonderful. Highly recommended!",
        name: "Priya Sharma"
    },
    {
        text: "I loved my bridal makeup. The team made my special day even more beautiful!",
        name: "Simran Kaur"
    },
    {
        text: "Beautiful salon, friendly staff and excellent skincare services. I will definitely visit again!",
        name: "Neha Verma"
    },
    {
        text: "The hair spa was relaxing and the results were amazing. Wonderful experience!",
        name: "Anjali Singh"
    }
];

let currentReview = 0;

function showReview() {
    document.getElementById("reviewText").textContent =
        `"${reviews[currentReview].text}"`;

    document.getElementById("reviewName").textContent =
        reviews[currentReview].name;
}

document.getElementById("nextReview").addEventListener("click", () => {
    currentReview = (currentReview + 1) % reviews.length;
    showReview();
});

document.getElementById("prevReview").addEventListener("click", () => {
    currentReview =
        (currentReview - 1 + reviews.length) % reviews.length;

    showReview();
});


// APPOINTMENT DATE VALIDATION

const dateInput = document.getElementById("date");

const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localToday;


// APPOINTMENT BOOKING SYSTEM

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const appointmentsList = document.getElementById("appointmentsList");

function getAppointments() {
    try {
        return JSON.parse(
            localStorage.getItem("luxeAppointments") || "[]"
        );
    } catch {
        return [];
    }
}

function saveAppointments(appointments) {
    localStorage.setItem(
        "luxeAppointments",
        JSON.stringify(appointments)
    );
}

function displayAppointments() {

    const appointments = getAppointments();

    appointmentsList.innerHTML = "";

    if (appointments.length === 0) {
        appointmentsList.textContent = "No appointments booked yet.";
        return;
    }

    appointments.forEach((appointment, index) => {

        const item = document.createElement("div");
        item.className = "appointment-item";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = appointment.name;

        const info = document.createElement("p");
        info.textContent =
            `${appointment.service} | ${appointment.date} | ${appointment.time}`;

        const status = document.createElement("small");
        status.textContent = "Booking requested";

        details.append(name, info, status);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-booking";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            if (confirm("Delete this appointment?")) {

                const updated = getAppointments();
                updated.splice(index, 1);

                saveAppointments(updated);
                displayAppointments();
            }
        });

        item.append(details, deleteButton);
        appointmentsList.appendChild(item);
    });
}

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const message = document.getElementById("message").value.trim();

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
        bookingMessage.textContent =
            "Please enter a valid 10-digit Indian mobile number.";
        return;
    }

    if (date < localToday) {
        bookingMessage.textContent =
            "Please select today or a future date.";
        return;
    }

    const appointment = {
        id: Date.now(),
        name,
        phone,
        service,
        date,
        time,
        message,
        status: "Requested"
    };

    const appointments = getAppointments();

    appointments.push(appointment);
    saveAppointments(appointments);

    bookingMessage.textContent =
        "✓ Appointment request saved successfully!";

    bookingMessage.style.color = "green";

    bookingForm.reset();
    displayAppointments();

});

displayAppointments();


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
        return;
    }

    const subject = encodeURIComponent("Website enquiry from " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    document.getElementById("contactStatus").textContent =
        "Opening your email application...";

    window.location.href =
        "mailto:hello@luxebeauty.com?subject=" +
        subject + "&body=" + body;

});


// BACK TO TOP

const backTop = document.querySelector(".back-top");

window.addEventListener("scroll", () => {

    backTop.style.display =
        window.scrollY > 400 ? "block" : "none";

});

// INITIAL STATE

backTop.style.display = "none";

console.log("LUXE BEAUTY Website Loaded Successfully!");
