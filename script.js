
/* =====================================================
   PERKS CAR WASH & DETAILING
   MAIN WEBSITE JAVASCRIPT
   Email submissions: Web3Forms (handled by HTML forms)
   WhatsApp: Direct WhatsApp links
===================================================== */


/* ================= PERKS WEBSITE SETTINGS ================= */

const PERKS_CONFIG = {
    whatsappNumber: "+971586778562"
};


/* ================= GENERAL FUNCTIONS ================= */

function navToggle() {
    document.querySelector(".navlinks")?.classList.toggle("open");
}


function money(n) {
    return new Intl.NumberFormat("en-US").format(n);
}


function whatsappLink(message) {
    const number = PERKS_CONFIG.whatsappNumber.replace(/\D/g, "");

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}


function openWhatsApp(message) {
    const number = PERKS_CONFIG.whatsappNumber;

    if (!number || number.includes("X")) {
        alert("Please add the PERKS WhatsApp number in script.js.");
        return;
    }

    window.open(whatsappLink(message), "_blank", "noopener");
}


/* ================= HOMEPAGE SLIDESHOW ================= */

function initSlides() {
    const slides = [...document.querySelectorAll(".hero-slide")];
    const dots = [...document.querySelectorAll(".dot")];

    if (!slides.length) return;

    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
        });

        currentSlide = index;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => showSlide(index));
    });

    setInterval(() => {
        showSlide((currentSlide + 1) % slides.length);
    }, 4500);
}


/* ================= SERVICE BOOKING / WHATSAPP ================= */

// Not called: booking-form.js handles this button (calling both opened WhatsApp twice).
function initBooking() {
    const form = document.querySelector("#bookingForm");

    if (!form) return;

    const whatsappBtn =
        document.querySelector("#bookingWhatsApp") ||
        document.querySelector("#sendBookingWhatsApp");

    if (!whatsappBtn) return;

    // Prevent duplicate listeners if this function is called again.
    if (whatsappBtn.dataset.whatsappInitialized === "true") return;

    whatsappBtn.dataset.whatsappInitialized = "true";

    whatsappBtn.addEventListener("click", function(e) {
        e.preventDefault();

        if (!form.reportValidity()) return;

        const d = Object.fromEntries(
            new FormData(form).entries()
        );

        const ref = "PK-" + Date.now().toString().slice(-8);

        const message =
`*PERKS CAR WASH & DETAILING*
*NEW APPOINTMENT BOOKING REQUEST*

Reference: ${ref}

*Customer Details*
Name: ${d.name || "N/A"}
Phone: ${d.phone || "N/A"}
Email: ${d.email || "N/A"}
Vehicle: ${d.vehicle || "N/A"}

*Appointment Details*
Service: ${d.service || "N/A"}
Preferred Date: ${d.date || "N/A"}
Preferred Time: ${d.time || "N/A"}

Additional Details: ${d.message || "N/A"}

Thank you for choosing PERKS!
Drive Clean. Drive Fresh. Drive PERKS.`;

        openWhatsApp(message);
    });
}


/* ================= QUOTATION FORM ================= */

function initQuotation() {
    const form = document.querySelector("#quoteForm");

    if (!form) return;

    const totalEl = document.querySelector("#quoteTotal");
    const selectedEl = document.querySelector("#selectedServices");

    const emailServices = document.querySelector("#emailServices");
    const emailTotal = document.querySelector("#emailTotal");

    if (!totalEl || !selectedEl || !emailServices || !emailTotal) {
        console.warn(
            "PERKS quotation: One or more quotation display/email fields are missing."
        );
        return;
    }

    function selected() {
        return [...form.querySelectorAll(
            'input[name="service"]:checked'
        )].map(input => ({
            name: input.dataset.name || input.value,
            price: Number(input.value)
        }));
    }

    function update() {
        const items = selected();

        const total = items.reduce(
            (sum, item) => sum + item.price,
            0
        );

        totalEl.textContent = "AED " + money(total);

        selectedEl.innerHTML = items.length
            ? items.map(item => `
                <div class="price-item">
                    <span>${item.name}</span>
                    <b class="price">AED ${money(item.price)}</b>
                </div>
            `).join("")
            : "<p class='hint'>No services selected yet.</p>";

        // These values are submitted to Web3Forms.
        emailServices.value = items.map(item =>
            `${item.name} - AED ${money(item.price)}`
        ).join("\n");

        emailTotal.value = "AED " + money(total);
    }


    /* Update quotation when services are selected */

    form.querySelectorAll('input[name="service"]').forEach(input => {
        input.addEventListener("change", update);
    });

    update();

    // Keep the raw checkbox prices out of the email (itemised list and total remain).
    form.addEventListener("formdata", e => e.formData.delete("service"));


    /* Print / Save PDF */

    document.querySelector("#printQuote")?.addEventListener("click", () => {
        window.print();
    });


    /* Submit quotation through Web3Forms */

    form.addEventListener("submit", function(e) {
        update();

        const items = selected();

        if (!items.length) {
            e.preventDefault();
            alert("Please select at least one service.");
            return;
        }

        if (!form.reportValidity()) {
            e.preventDefault();
            return;
        }

        /*
          Do not prevent the normal form submission.
          Web3Forms receives the form directly.
        */
    });


    /* Send quotation through WhatsApp */

    const quoteWhatsApp = document.querySelector("#quoteWhatsApp");

    if (quoteWhatsApp) {

        quoteWhatsApp.addEventListener("click", function(e) {
            e.preventDefault();

            if (!form.reportValidity()) return;

            const d = Object.fromEntries(
                new FormData(form).entries()
            );

            const items = selected();

            if (!items.length) {
                alert("Please select at least one service.");
                return;
            }

            const total = items.reduce(
                (sum, item) => sum + item.price,
                0
            );

            const lines = items.map(item =>
                `${item.name}: AED ${money(item.price)}`
            ).join("\n");

            const message =
`*PERKS CAR WASH & DETAILING*
*NEW QUOTATION REQUEST*

*Customer Details*
Name: ${d.name || "N/A"}
Phone: ${d.phone || "N/A"}
Email: ${d.email || "N/A"}
Vehicle: ${d.vehicle || "N/A"}

*Selected Services*
${lines}

*TOTAL: AED ${money(total)}*

Additional Notes:
${d.notes || "N/A"}

Thank you for choosing PERKS!
Drive Clean. Drive Fresh. Drive PERKS.`;

            openWhatsApp(message);
        });
    }
}


/* ================= ZOHO BOOKING MODAL ================= */

function openZohoBooking() {
    const modal = document.getElementById("zohoBookingModal");

    if (!modal) return;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}


function closeZohoBooking() {
    const modal = document.getElementById("zohoBookingModal");

    if (!modal) return;

    modal.classList.remove("active");
    document.body.style.overflow = "";
}


function initZohoModal() {
    const zohoModal = document.getElementById("zohoBookingModal");

    if (!zohoModal) return;

    zohoModal.addEventListener("click", function(event) {
        if (event.target === zohoModal) {
            closeZohoBooking();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeZohoBooking();
        }
    });
}


/* ================= FLOATING INQUIRIES MENU ================= */

function initInquiryMenu() {
    const inquiryToggle = document.getElementById("inquiryToggle");
    const inquiryOptions = document.getElementById("inquiryOptions");
    const inquiryIcon = document.getElementById("inquiryIcon");

    if (!inquiryToggle || !inquiryOptions || !inquiryIcon) return;

    inquiryToggle.addEventListener("click", function() {

        const isOpen = inquiryOptions.classList.toggle("show");

        inquiryIcon.textContent = isOpen ? "×" : "+";

    });
}


/* ================= INITIALIZE WEBSITE ================= */

document.addEventListener("DOMContentLoaded", function() {

    initSlides();
    initQuotation();

    initZohoModal();
    initInquiryMenu();

});

// Keep menu jumps clear of the sticky header, whatever its height.
(function () {
    const header = document.querySelector("header");
    if (!header) return;
    const update = () => document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    update();
})();

// Show the back-to-top arrow from the bottom of the FAQ section downwards.
(function () {
    const arrow = document.querySelector(".back-to-top");
    const faq = document.querySelector(".faq-section");
    if (!arrow || !faq) return;
    const update = () => arrow.classList.toggle("show", faq.getBoundingClientRect().bottom <= window.innerHeight);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
})();

// Mobile only: close the menu, then land with the heading just below the header.
(function () {
    const mobile = window.matchMedia("(max-width: 850px)");
    function jump(hash) {
        const target = hash && document.querySelector(hash);
        if (!target) return;
        const heading = target.matches("h2") ? target : target.querySelector("h2, .section-label") || target;
        const header = document.querySelector("header");
        window.scrollTo({ top: heading.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 16, behavior: "smooth" });
    }
    document.querySelectorAll(".navlinks a, .explore-menu a").forEach(link => {
        link.addEventListener("click", function (e) {
            if (!mobile.matches) return;
            document.querySelector(".navlinks")?.classList.remove("open");
            if (link.pathname === location.pathname && link.hash) {
                e.preventDefault();
                history.pushState(null, "", link.hash);
                requestAnimationFrame(() => jump(link.hash));
            }
        });
    });
    window.addEventListener("load", () => { if (mobile.matches && location.hash) setTimeout(() => jump(location.hash), 100); });
})();
