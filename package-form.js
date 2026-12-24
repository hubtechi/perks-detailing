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
            date: "Preferred Date",
            time: "Preferred Time",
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
