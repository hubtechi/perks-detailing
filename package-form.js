document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("packageBookingForm");
    const whatsappButton = document.getElementById("sendPackageWhatsApp");
    const PERKS_WHATSAPP = "971586778562";

    // Prevent customers from selecting past dates.
    const dateInput = document.getElementById("date");
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];
    dateInput.min = localToday;

    // WhatsApp booking remains separate from email form submission.
    whatsappButton.addEventListener("click", function () {
        const email = bookingForm.elements.email;
        email.required = false; // optional for WhatsApp
        if (!bookingForm.reportValidity()) return;

        const data = new FormData(bookingForm);
        let message = `*PERKS CAR WASH & DETAILING*
*NEW PACKAGE BOOKING REQUEST*

`;

        const labels = {
            name: "Customer Name",
            phone: "Phone Number",
            email: "Email Address",
            vehicle: "Vehicle Make and Model",
            package: "Selected Package",
            vehicle_category: "Vehicle Category",
            price: "Package Price",
            date: "Preferred Date",
            time: "Preferred Time",
            location: "Service Location",
            message: "Additional Details"
        };

        for (const [key, value] of data.entries()) {
            if (labels[key] && String(value).trim() !== "") {
                message += `*${labels[key]}:* ${value}\n`;
            }
        }

        message += `

Thank you for choosing PERKS!

Drive Clean. Drive Fresh. Drive PERKS.`;

        const whatsappURL =
            `https://wa.me/${PERKS_WHATSAPP}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, "_blank");
    });
});

// Preselect the package the customer came from.
document.addEventListener("DOMContentLoaded", function () {
    const key = new URLSearchParams(window.location.search).get("package");
    const names = {
        signature: "Signature Refresh Package",
        ultimate: "The Ultimate Package",
        luxury: "The Luxury Package"
    };
    if (names[key]) document.getElementById("package").value = names[key];
});

// Show the price for the chosen package and vehicle category.
document.addEventListener("DOMContentLoaded", function () {
    const prices = {
        "Signature Refresh Package": { "Sedan": 349, "SUV": 459, "Large SUV": 549 },
        "The Ultimate Package": { "Sedan": 699, "SUV": 849, "Large SUV": 999 },
        "The Luxury Package": { "Sedan": 999, "SUV": 1299, "Large SUV": 1499 }
    };
    const form = document.getElementById("packageBookingForm");
    const packageSelect = document.getElementById("package");
    const category = document.getElementById("category");
    const price = document.getElementById("price");

    function showPrice() {
        const amount = (prices[packageSelect.value] || {})[category.value];
        price.value = amount ? "AED " + amount.toLocaleString("en-US") : "";
    }

    packageSelect.addEventListener("change", showPrice);
    category.addEventListener("change", showPrice);
    form.addEventListener("reset", function () { setTimeout(showPrice, 0); });
    showPrice();
});

// Email address is required only for email submissions.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("sendPackageWhatsApp")?.form;
    form?.querySelector('[type="submit"]').addEventListener("click", function () {
        form.elements.email.required = true;
    });
});
