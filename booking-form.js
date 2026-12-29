document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const selectedService = params.get("service");
    const serviceDropdown = document.getElementById("service");

    if (selectedService && serviceDropdown) {
        const options = Array.from(serviceDropdown.options);
        const matchingOption = options.find(option =>
            option.text.trim().toLowerCase() === selectedService.trim().toLowerCase()
        );
        if (matchingOption) serviceDropdown.value = matchingOption.value;
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    const whatsappButton = document.getElementById("sendBookingWhatsApp");
    const PERKS_WHATSAPP = "971586778562";

    whatsappButton.addEventListener("click", function () {
        const email = bookingForm.elements.email;
        email.required = false; // optional for WhatsApp
        if (!bookingForm.reportValidity()) return;

        const data = new FormData(bookingForm);
        let message = `*PERKS CAR WASH & DETAILING*
*NEW APPOINTMENT BOOKING REQUEST*

`;

        const labels = {
            name: "Customer Name",
            phone: "Phone Number",
            email: "Email Address",
            vehicleCategory: "Vehicle Category",
            vehicle: "Vehicle Make and Model",
            service: "Service Required",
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

        const pricingInfo = document.getElementById("servicePriceInfo");
        if (pricingInfo && pricingInfo.textContent.trim() !== "") {
            message += `\n*Service Price & Duration:* ${pricingInfo.textContent}\n`;
        }

        message += `
Thank you for choosing PERKS!
Drive Clean. Drive Fresh. Drive PERKS.`;

        const whatsappURL =
            `https://wa.me/${PERKS_WHATSAPP}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, "_blank");
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const category = document.getElementById("vehicleCategory");
    const service = document.getElementById("service");
    const infoBox = document.getElementById("serviceInfo");
    const infoText = document.getElementById("servicePriceInfo");

    const prices = {
        "Premium Wash": {
            "Sedan": "45 mins — AED 100",
            "SUV": "45 mins — AED 130",
            "Large SUV": "45 mins — AED 160"
        },
        "Interior Detailing": {
            "Sedan": "2 hours — AED 299",
            "SUV": "3 hours — AED 399",
            "Large SUV": "3 hours — AED 499"
        },
        "Polishing": {
            "Sedan": "2 hours — AED 449",
            "SUV": "3 hours — AED 599",
            "Large SUV": "3 hours — AED 749"
        },
        "Ceramic Coating": {
            "Sedan": "3 hours — AED 900",
            "SUV": "3 hours — AED 1,200",
            "Large SUV": "3 hours — AED 1,500"
        },
        "Headlight Restoration": {
            "all": "30 mins — AED 180"
        },
        "Engine Bay Detailing": {
            "Sedan": "30 minutes — AED 150",
            "SUV": "30 minutes — AED 180",
            "Large SUV": "30 minutes — AED 220"
        },
        "Signature Refresh Package": { "Sedan": "AED 349", "SUV": "AED 459", "Large SUV": "AED 549" },
        "The Ultimate Package": { "Sedan": "AED 699", "SUV": "AED 849", "Large SUV": "AED 999" },
        "The Luxury Package": { "Sedan": "AED 999", "SUV": "AED 1,299", "Large SUV": "AED 1,499" },
        "Leather Care": {
            "Sedan": "40 minutes — AED 179",
            "SUV": "60 minutes — AED 229",
            "Large SUV": "60 minutes — AED 279"
        }
    };

    function updateServiceInfo() {
        infoText.textContent = ""; // never carry an old price into a message
        const selectedCategory = category.value;
        const selectedService = service.value;

        if (!selectedCategory || !selectedService) {
            infoBox.style.display = "none";
            return;
        }

        const servicePrices = prices[selectedService];
        if (!servicePrices) {
            infoBox.style.display = "none";
            return;
        }

        const details = servicePrices["all"] || servicePrices[selectedCategory];

        if (details) {
            infoText.textContent =
                selectedService + " | " + selectedCategory + " | " + details;
            infoBox.style.display = "block";
        } else {
            infoBox.style.display = "none";
        }
    }

    category.addEventListener("change", updateServiceInfo);
    service.addEventListener("change", updateServiceInfo);
    updateServiceInfo();
});

// Email address is required only for email submissions.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("sendBookingWhatsApp")?.form;
    form?.querySelector('[type="submit"]').addEventListener("click", function () {
        form.elements.email.required = true;
    });
});

// No past dates.
document.addEventListener("DOMContentLoaded", function () {
    const d = new Date();
    document.getElementById("date").min =
        new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split("T")[0];
});
