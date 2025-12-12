// LOGIN BÁSICO
function login() {
    let u = document.getElementById("login-user").value;
    let p = document.getElementById("login-pass").value;

    if (u === "admin" && p === "1234") {
        document.getElementById("login-section").classList.add("hidden");
        document.getElementById("menu").classList.remove("hidden");
    } else {
        alert("Usuario incorrecto");
    }
}

// CERRAR SESIÓN
function cerrarSesion() {
    location.reload();
}

// CAMBIAR VISTA
function mostrar(id) {
    document.getElementById("registro").classList.add("hidden");
    document.getElementById("agenda").classList.add("hidden");
    document.getElementById("carrito").classList.add("hidden");

    document.getElementById(id).classList.remove("hidden");
}

/* -------------------- REGISTRO -------------------- */
function guardarDueno() {
    let d = {
        nombre: document.getElementById("dueno-nombre").value,
        tel: document.getElementById("dueno-tel").value,
        correo: document.getElementById("dueno-correo").value
    };

    localStorage.setItem("dueno", JSON.stringify(d));
    alert("Dueño guardado");
}

function guardarMascota() {
    let m = {
        nombre: document.getElementById("mascota-nombre").value,
        especie: document.getElementById("mascota-especie").value,
        raza: document.getElementById("mascota-raza").value
    };

    localStorage.setItem("mascota", JSON.stringify(m));
    alert("Mascota guardada");
}

/* -------------------- AGENDA -------------------- */
function guardarAgenda() {
    let a = {
        fecha: document.getElementById("ag-fecha").value,
        hora: document.getElementById("ag-hora").value,
        mascota: document.getElementById("ag-mascota").value,
        servicio: document.getElementById("ag-servicio").value
    };

    localStorage.setItem("agenda", JSON.stringify(a));
    alert("Servicio Agendado");
}

/* -------------------- CARRITO -------------------- */
let productos = [
    { nombre: "Baño", precio: 20, img: "imagenes/baños.jpg" },
    { nombre: "Corte", precio: 15, img: "imagenes/corte.jpg" },
    { nombre: "Juguete", precio: 10, img: "imagenes/juguetes.jpg" },
    { nombre: "Comida", precio: 8, img: "imagenes/comida.jpg" }
];

let carrito = [];

// Mostrar catálogo
window.onload = function () {
    let cat = document.getElementById("catalogo");

    productos.forEach((p, i) => {
        let div = document.createElement("div");
        div.classList.add("producto");

        div.innerHTML = `
            <img src="${p.img}" class="img-producto">
            <h4>${p.nombre}</h4>
            <p>${p.precio} bs</p>
            <button onclick="comprar(${i})">Comprar</button>
        `;

        cat.appendChild(div);
    });
};
function comprar(i) {
    carrito.push(productos[i]);
    mostrarCarrito();
}

function mostrarCarrito() {
    let cont = document.getElementById("items");
    cont.innerHTML = "";

    let subtotal = 0;

    carrito.forEach((p, index) => {
        subtotal += p.precio;

        let div = document.createElement("div");
        div.innerHTML = `
            ${p.nombre} ${p.precio} bs
            <span onclick="eliminar(${index})" style="color:red; cursor:pointer; float:right;">X</span>
        `;
        cont.appendChild(div);
    });

    let total = subtotal;

    document.getElementById("totales").innerHTML =
    "Subtotal: " + subtotal + " bs<br>" +
    "Total: " + total + " bs";

}
function eliminar(i) {
    carrito.splice(i, 1)
    mostrarCarrito()
}