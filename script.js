// === CONFIGURACIÓN ===
const numeroWhatsApp = "573169293263"; // Cambia por tu número
const tasaUSD = 4000; // 1 USD = 4000 COP (editable)

// === Cargar datos guardados ===
window.onload = function() {
    const nombreGuardado = localStorage.getItem("nombre");
    const telefonoGuardado = localStorage.getItem("telefono");

    if (nombreGuardado) {
        document.getElementById("nombre").value = nombreGuardado;
    }

    if (telefonoGuardado) {
        document.getElementById("telefono").value = telefonoGuardado;
    }

    calcularTotal();
};

// === Calcular automáticamente cuando cambian valores ===
document.addEventListener("input", function(e) {
    if (["precioHora", "horas", "moneda"].includes(e.target.id)) {
        calcularTotal();
    }
});

function calcularTotal() {
    const moneda = document.getElementById("moneda").value;
    const precio = parseFloat(document.getElementById("precioHora").value) || 0;
    const horas = parseFloat(document.getElementById("horas").value) || 0;

    let total = precio * horas;

    if (moneda === "USD") {
        total = total / tasaUSD;
        document.getElementById("simbolo").innerText = "USD";
    } else {
        document.getElementById("simbolo").innerText = "COP";
    }

    document.getElementById("total").innerText = total.toLocaleString("es-CO", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function enviarReserva() {
    const moneda = document.getElementById("moneda").value;
    const precio = document.getElementById("precioHora").value;
    const horas = document.getElementById("horas").value;
    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const total = document.getElementById("total").innerText;

    if (!nombre || !telefono || !horas) {
        alert("Completa todos los campos.");
        return;
    }

    // Guardar datos del cliente
    localStorage.setItem("nombre", nombre);
    localStorage.setItem("telefono", telefono);

    const mensaje = `
Nueva reserva de clase:

Nombre: ${nombre}
Teléfono: ${telefono}
Horas solicitadas: ${horas}
Precio por hora: ${precio} ${moneda}
Total estimado: ${total} ${moneda}
`;

    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
}