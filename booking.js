/* ================= SERVICE & PACKAGE BOOKING POPUP ================= */

document.addEventListener("DOMContentLoaded", function () {
    const triggers = document.querySelectorAll(".service-book-link, .book-online");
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
                <button type="button" class="booking-back">Back</button>
            </div>
        </div>`;
    document.body.appendChild(modal);

    const find = selector => modal.querySelector(selector);
    const title = find("#bookingTitle");
    const text = find(".booking-choice-text");
    const online = find(".booking-primary");
    const whatsapp = find(".booking-secondary");
    const list = find(".category-list");
    let current = "";
    let fromMethodStep = true;

    function showStep(step) {
        modal.querySelectorAll("[data-step]").forEach(el => {
            el.hidden = el.dataset.step !== step;
        });
        title.textContent = step === "method" ? "Book Your Service" : "Choose Your Vehicle";
        text.textContent = step === "method"
            ? "Choose your preferred booking method."
            : "Select your vehicle category to continue.";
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

        showStep("category");
        if (missing) text.textContent = "Greyed-out options are not yet available online. Please book via WhatsApp.";
        find(".booking-back").textContent = fromMethodStep ? "Back" : "Close";
    }

    online.addEventListener("click", showCategories);

    find(".booking-back").addEventListener("click", () => {
        if (fromMethodStep) showStep("method");
        else closeServiceBooking();
    });

    triggers.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            current = this.dataset.service;
            if (!current) return;

            find("#selectedServiceName").textContent = current;

            // Package pages already offer WhatsApp, so go straight to the vehicle choice.
            fromMethodStep = this.classList.contains("service-book-link");

            // Pass selected service to PERKS booking page.
            whatsapp.href = "services.html?service=" + encodeURIComponent(current);

            // Fleet Vehicle Care: show PERKS booking only.
            online.hidden = !PERKS_BOOKING_LINKS[current];

            if (fromMethodStep) showStep("method");
            else showCategories();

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
