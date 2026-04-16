let totalCompra = 0;

function calcular() {
    let precio = document.getElementById("producto").value;
    let cantidad = document.getElementById("cantidad").value;
    totalCompra = precio * cantidad;

    document.getElementById("total").innerText =
        "Total a pagar: $" + totalCompra.toFixed(2);
}

function pagoEfectivo() {
    let codigo = Math.floor(100000 + Math.random() * 900000);
    document.getElementById("resultado").innerHTML = `
        <h3>Pago en Efectivo</h3>
        <p>Dirígete a caja y paga con este código:</p>
        <h2>${codigo}</h2>
    `;
}

function pagoTarjeta() {
    document.getElementById("resultado").innerHTML = `
        <h3>Pago con Tarjeta</h3>
        <p>Pago aprobado ✔️</p>
        <p>Total: $${totalCompra.toFixed(2)}</p>
    `;
}

function pagoDeuna() {
    document.getElementById("resultado").innerHTML = `
        <h3>Pago con DeUna</h3>
        <p>Escanea el QR (simulado)</p>
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=PAGO-${totalCompra}">
        <p>Pago confirmado ✔️</p>
    `;
}
