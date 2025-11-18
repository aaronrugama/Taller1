function mostrarResultado(idElemento, mensaje) {
    document.getElementById(idElemento).textContent = mensaje;
}

//Costo de entrada al parque
function calcularEntrada() {
    const edad = parseInt(document.getElementById("edad").value);
    let costo;

    if (isNaN(edad)) {
        costo = "Por favor, ingresa una edad válida.";
    } else if (edad > 1 && edad < 4) {
        costo = "Entras GRATIS";
    } else if (edad >= 4 && edad <= 8) {
        costo = "Debes pagar: $2";
    } else if (edad >= 9 && edad <= 16) {
        costo = "Debes pagar: $5";
    } else if (edad >= 17 && edad <= 35) {
        costo = "Debes pagar: $7";
    } else if (edad > 35) {
        costo = "Debes pagar: $10";
    } else {
        costo = "La edad no es válida para entrar.";
    }

    mostrarResultado("resultadoEntrada", costo);
}

//Categoría del empleado
function determinarCategoria() {
    const codigo = document.getElementById("codigoEmpleado").value.trim();
    let mensaje;
    
    if (codigo.length !== 3 || isNaN(codigo)) {
        mensaje = "El código debe tener exactamente 3 dígitos numéricos.";
    } else {
        let pares = 0;
        for (let digito of codigo) {
            if (parseInt(digito) % 2 === 0) pares++;
        }

        const categorias = ["Seguridad", "Staff", "Directivo", "Director General"];
        mensaje = `Categoría: ${categorias[pares]}`;
    }

    mostrarResultado("resultadoCategoria", mensaje);
}

//Cálculo de la pendiente
function calcularPendiente() {
    const x1 = parseFloat(document.getElementById("x1").value);
    const y1 = parseFloat(document.getElementById("y1").value);
    const x2 = parseFloat(document.getElementById("x2").value);
    const y2 = parseFloat(document.getElementById("y2").value);
    let resultado;

    if ([x1, y1, x2, y2].some(isNaN)) {
        resultado = "Por favor ingresa valores válidos.";
    } else if (x1 === x2) {
        resultado = "La pendiente es indefinida (línea vertical)";
    } else {
        const pendiente = (y2 - y1) / (x2 - x1);
        resultado = `La pendiente es: ${pendiente.toFixed(2)}`;
    }

    mostrarResultado("resultadoPendiente", resultado);
}

//Estado del clima
function determinarClima() {
    const temperatura = parseFloat(document.getElementById("temperatura").value);
    const humedad = parseFloat(document.getElementById("humedad").value);
    let mensaje;

    if (isNaN(temperatura) || isNaN(humedad)) {
        mensaje = "Valores inválidos. Ingresa números correctos";
    } else if (temperatura < 10) {
        mensaje = "Clima frío";
    } else if (temperatura >= 10 && temperatura <= 25) {
        mensaje = humedad < 60 ? "Clima templado y seco" : "Clima templado y húmedo";
    } else if (temperatura >= 26 && temperatura <= 35) {
        mensaje = "Clima cálido";
    } else if (temperatura > 35) {
        mensaje = "Clima caluroso extremo, mantente hidratado";
    } else {
        mensaje = "Valores fuera de rango, verifica los datos";
    }

    mostrarResultado("resultadoClima", mensaje);
}
