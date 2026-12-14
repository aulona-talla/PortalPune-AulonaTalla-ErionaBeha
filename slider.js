const slidet = document.querySelectorAll(".slide");
const butoniPara = document.getElementById("para");
const butoniMbrapa = document.getElementById("mbrapa");

let slideAktual = 0;

function shfaqSlide(index) {
    slidet.forEach(function(slide) {
        slide.classList.remove("aktiv");
    });

    slidet[index].classList.add("aktiv");
}

butoniPara.addEventListener("click", function() {
    slideAktual++;

    if (slideAktual >= slidet.length) {
        slideAktual = 0;
    }

    shfaqSlide(slideAktual);
});

butoniMbrapa.addEventListener("click", function() {
    slideAktual--;

    if (slideAktual < 0) {
        slideAktual = slidet.length - 1;
    }

    shfaqSlide(slideAktual);
});

setInterval(function() {
    slideAktual++;

    if (slideAktual >= slidet.length) {
        slideAktual = 0;
    }

    shfaqSlide(slideAktual);
}, 4000);