// Fleet quotation form: email via Web3Forms, or a completed WhatsApp message.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("fleetForm");
    const email = form.elements.email;
    const d = new Date();
    form.querySelector("#date").min =
        new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split("T")[0];

    form.querySelector('[type="submit"]').addEventListener("click", () => email.required = true);

    document.getElementById("sendFleetWhatsApp").addEventListener("click", function () {
        email.required = false;
        if (!form.reportValidity()) return;

        const lines = [...form.querySelectorAll(".field-grid [name]")]
            .filter(el => el.value.trim())
            .map(el => "*" + el.labels[0].textContent.replace(/ \(.*\)| \*/g, "") + ":* " + el.value.trim());

        openWhatsApp("*PERKS CAR WASH & DETAILING*\n*FLEET QUOTATION REQUEST*\n\n" + lines.join("\n"));
    });
});
