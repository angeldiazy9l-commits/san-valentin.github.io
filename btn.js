const enlace = document.getElementById("btn");
const sonido = new Audio("minecraft_click.mp3")

enlace.addEventListener("click", function(e) {
    e.preventDefault();

    sonido.play();

    setTimeout(() => {
        window.location.href = enlace.href;
    }, 900);
});

const enlace2 = document.getElementById("btn2");
const sonido2 = new Audio("minecraft_click.mp3")

enlace2.addEventListener("click", function(e) {
    e.preventDefault();

    sonido.play();

    setTimeout(() => {
        window.location.href = enlace2.href;
    }, 900);
});

const enlace3 = document.getElementById("btn3");
const sonido3 = new Audio("minecraft_click.mp3")

enlace3.addEventListener("click", function(e) {
    e.preventDefault();

    sonido.play();

    setTimeout(() => {
        window.location.href = enlace3.href;
    }, 900);
});