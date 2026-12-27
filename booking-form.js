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
        "Engine Bay Cleaning": {
            "Sedan": "30 minutes — AED 150",
            "SUV": "30 minutes — AED 180",
            "Large SUV": "30 minutes — AED 220"
        },
        "Leather Care": {
            "Sedan": "40 minutes — AED 179",
            "SUV": "60 minutes — AED 229",
            "Large SUV": "60 minutes — AED 279"
        }
    };

    function updateServiceInfo() {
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

// Offer only start times that finish by closing time (9:00 PM).
document.addEventListener("DOMContentLoaded", function () {
    const service = document.getElementById("service");
    const category = document.getElementById("vehicleCategory");
    const time = document.getElementById("time");
    const hours = {
        "Premium Wash": [0.75, 0.75, 0.75],
        "Interior Detailing": [2, 3, 3],
        "Polishing": [2, 3, 3],
        "Ceramic Coating": [3, 3, 3],
        "Headlight Restoration": [0.5, 0.5, 0.5],
        "Engine Bay Cleaning": [0.5, 0.5, 0.5],
        "Leather Care": [2 / 3, 1, 1]
    };

    function limitTimes() {
        const index = Math.max(0, ["Sedan", "SUV", "Large SUV"].indexOf(category.value));
        const duration = (hours[service.value] || [0])[index];
        Array.from(time.options).slice(1).forEach(option => {
            const [clock, half] = option.text.split(" ");
            const start = (parseInt(clock, 10) % 12) + (half === "PM" ? 12 : 0);
            option.disabled = start + duration > 21;
        });
        if (time.selectedOptions[0].disabled) time.value = "";
    }

    service.addEventListener("change", limitTimes);
    category.addEventListener("change", limitTimes);
    limitTimes();
});
