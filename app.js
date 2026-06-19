const boton = document.getElementById("btnLogin");

boton.addEventListener("click", () => {

    boton.innerHTML = "✓ Ingresando...";

    boton.style.transform = "scale(1.05)";
    boton.style.background =
        "linear-gradient(90deg,#1D4ED8,#60A5FA)";

    setTimeout(() => {
        boton.innerHTML = "✓ Bienvenid@";
    }, 1500);

});