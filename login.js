
const loginForm = document.querySelector("form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const fjalekalimi = document.getElementById("fjalekalimi").value;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let gabimet = [];

        if (!emailRegex.test(email)) {
            gabimet.push("Email adresa nuk është valide.");
        }

        if (fjalekalimi.length < 8) {
            gabimet.push("Fjalëkalimi duhet të ketë së paku 8 karaktere.");
        }

        if (gabimet.length > 0) {
            alert(gabimet.join("\n"));
        } else {
            alert("Të dhënat e hyrjes u validuan me sukses!");
        }
    });
}
