
const registerForm = document.querySelector("form");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const emri = document.getElementById("emri").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefoni = document.getElementById("telefoni").value.trim();
        const qyteti = document.getElementById("qyteti").value;
        const fjalekalimi = document.getElementById("fjalekalimi").value;
        const konfirmo = document.getElementById("konfirmo").value;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let gabimet = [];

        if (emri.length < 2) {
            gabimet.push("Emri duhet të ketë së paku 2 karaktere.");
        }

        if (!emailRegex.test(email)) {
            gabimet.push("Email adresa nuk është valide.");
        }

        if (telefoni !== "" && !/^[0-9\s+()-]{8,15}$/.test(telefoni)) {
            gabimet.push("Numri i telefonit nuk është valid.");
        }

        if (qyteti === "") {
            gabimet.push("Ju lutem zgjidhni qytetin.");
        }

        if (fjalekalimi.length < 8) {
            gabimet.push("Fjalëkalimi duhet të ketë së paku 8 karaktere.");
        }

        if (fjalekalimi !== konfirmo) {
            gabimet.push("Fjalëkalimet nuk përputhen.");
        }

        if (gabimet.length > 0) {
            alert(gabimet.join("\n"));
        } else {
            alert("Regjistrimi u validua me sukses!");
        }
    });
}