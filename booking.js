/* ================= SERVICE & PACKAGE BOOKING POPUP ================= */

document.addEventListener("DOMContentLoaded", function () {
    const triggers = document.querySelectorAll(".service-book-link, .book-online, .book-now");
    if (!triggers.length) return;

    const modal = document.createElement("dialog");
    modal.className = "booking-dialog";
    modal.setAttribute("aria-labelledby", "bookingTitle");
    modal.innerHTML = `
        <div class="service-booking-modal-content">
            <button type="button" class="service-booking-close" aria-label="Close popup">&times;</button>
            <h2 id="bookingTitle"></h2>
            <p id="selectedServiceName"></p>
            <p class="booking-choice-text"></p>
            <div class="service-booking-options" data-step="method">
                <button type="button" class="btn booking-primary">BOOK ONLINE</button>
                <a class="btn booking-secondary">BOOK VIA WHATSAPP</a>
            </div>
            <div class="service-booking-options" data-step="category">
                <div class="category-list"></div>
                <a class="btn booking-secondary category-whatsapp" target="_blank" rel="noopener noreferrer">BOOK VIA WHATSAPP</a>
            </div>
            <div class="service-booking-options" data-step="type">
                <a class="btn booking-primary" href="https://perkscarwashanddetailingllc.zohobookings.com/perkscarwashanddetailingllc" target="_blank" rel="noopener noreferrer">INDIVIDUAL SERVICES</a>
                <a class="btn booking-primary" href="https://perkscarwashanddetailingllc.zohobookings.com/5017911000000058002" target="_blank" rel="noopener noreferrer">PREMIUM PACKAGES</a>
                <a class="btn booking-secondary" href="https://wa.me/971586778562?text=Hello%20PERKS%2C%20I%20would%20like%20to%20book%20a%20mobile%20car%20detailing%20appointment.%0A%0AName%3A%0AService%20or%20package%3A%0AVehicle%20category%20%28Sedan%20%2F%20SUV%20%2F%20Large%20SUV%29%3A%0AVehicle%20make%20and%20model%3A%0ALocation%3A%0APreferred%20date%20and%20time%3A" target="_blank" rel="noopener noreferrer">BOOK VIA WHATSAPP</a>
            </div>
            <button type="button" class="booking-back">Back</button>
        </div>`;
    document.body.appendChild(modal);

    const find = selector => modal.querySelector(selector);
    const title = find("#bookingTitle");
    const text = find(".booking-choice-text");
    const online = find(".booking-primary");
    const whatsapp = find(".booking-secondary");
    const list = find(".category-list");
    const back = find(".booking-back");
    let current = "";
    let previous = []; // steps the customer can go back to

    const headings = {
        method: ["Book Your Service", "Choose your preferred booking method."],
        type: ["Book Now", "What would you like to book?"],
        category: ["Choose Your Vehicle", "Select your vehicle category to continue."]
    };
    let step = "";

    function showStep(next) {
        step = next;
        modal.querySelectorAll("[data-step]").forEach(el => {
            el.hidden = el.dataset.step !== step;
        });
        [title.textContent, text.textContent] = headings[step];
        find("#selectedServiceName").textContent =
            step === "method" || step === "category" ? current : "";
        back.hidden = !previous.length;
        if (step === "category") showCategories();
    }

    function goTo(next) {
        previous.push(step);
        showStep(next);
    }

    // Booking request form with the chosen service or package already filled in.
    function formLink(name) {
        const pack = /signature|ultimate|luxury/i.exec(name);
        return pack
            ? "packages.html?package=" + pack[0].toLowerCase() + "#packageBookingForm"
            : "services.html?service=" + encodeURIComponent(name) + "#bookingForm";
    }

    function showCategories() {
        list.replaceChildren();
        let missing = false;

        Object.entries(PERKS_BOOKING_LINKS[current] || {}).forEach(([category, url]) => {
            const item = document.createElement(url ? "a" : "button");
            item.className = "btn booking-primary";
            item.textContent = category;

            if (url) {
                item.href = url;
                item.target = "_blank";
                item.rel = "noopener noreferrer";
            } else {
                item.type = "button";
                item.disabled = true;
                missing = true;
            }
            list.appendChild(item);
        });

        if (missing) text.textContent = "Greyed-out options are not yet available online. Please use WhatsApp.";
        if (!PERKS_BOOKING_LINKS[current]) text.textContent = "Contact us on WhatsApp to arrange this service.";

        find(".category-whatsapp").href = formLink(current);
    }

    online.addEventListener("click", () => goTo("category"));

    back.addEventListener("click", () => showStep(previous.pop()));

    triggers.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const isBookNow = this.classList.contains("book-now");
            current = isBookNow ? "" : this.dataset.service;
            previous = [];

            // Pass selected service to PERKS booking page.
            whatsapp.href = formLink(current);

            // Fleet Vehicle Care: show PERKS booking only.
            online.hidden = !PERKS_BOOKING_LINKS[current];

            // Homepage asks Individual Services or Premium Packages; package pages go straight to the vehicle choice.
            if (isBookNow) showStep("type");
            else if (this.classList.contains("service-book-link")) showStep("method");
            else showStep("category");

            modal.showModal();
            document.body.style.overflow = "hidden";
        });
    });

    // Close popup function.
    function closeServiceBooking() {
        modal.close();
    }

    // Make the function available to HTML onclick attributes.
    window.closeServiceBooking = closeServiceBooking;

    find(".service-booking-close").addEventListener("click", closeServiceBooking);

    // Close when clicking outside popup.
    modal.addEventListener("click", function (e) {
        if (e.target === modal) closeServiceBooking();
    });

    // Close using Escape key. (built into <dialog>; this restores page scrolling)
    modal.addEventListener("close", () => {
        document.body.style.overflow = "";
    });
});
