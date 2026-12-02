document.addEventListener('DOMContentLoaded', function () {

    const formulario = document.querySelector("#formulario");

    formulario.addEventListener('submit', function (e) {
        e.preventDefault();
        let inputNumero = document.getElementById("inputNumero").value;

        const contenedor = document.getElementById("contenedor");
        const nuevo = factorizar(inputNumero);
        contenedor.innerHTML = `<div><strong>El factor es: ${nuevo}</strong></div>`
        console.log(inputNumero);
    });

    formulario.reset();

    function factorizar(numero) {
        const factor = [];
        let divisor = 2;
        while (numero >= 2) {
            if (numero % divisor === 0) {
                factor.push(divisor);
                numero = numero / divisor;
            } else {
                divisor++;
            }
        }
        return factor;
    }
});