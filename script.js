console.log("JS conectado correctamente");

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formActivos");

    mostrarDatos();

    form.addEventListener("submit", function(e){
        e.preventDefault();

        const datos = {
            codigo: form.codigo.value,
            descripcion: form.descripcion.value,
            marca: form.marca.value,
            modelo: form.modelo.value,
            serie: form.serie.value,
            stockMinimo: form.stockMinimo.value,
            existencias: form.existencias.value,
            precio: form.precio.value
        };

        let lista = JSON.parse(localStorage.getItem("activos")) || [];
        lista.push(datos);
        localStorage.setItem("activos", JSON.stringify(lista));

        form.reset();
        mostrarDatos();
    });
});

function mostrarDatos(){
    let lista = JSON.parse(localStorage.getItem("activos")) || [];
    let tabla = document.getElementById("tablaDatos");

    tabla.innerHTML = "";

    lista.forEach((item, index) => {
        tabla.innerHTML += `
        <tr>
            <td>${item.codigo}</td>
            <td>${item.descripcion}</td>
            <td>${item.marca}</td>
            <td>${item.modelo}</td>
            <td>${item.serie}</td>
            <td>${item.stockMinimo}</td>
            <td>${item.existencias}</td>
            <td>${item.precio}</td>
            <td>
                <button onclick="eliminar(${index})">Eliminar</button>
            </td>
        </tr>
        `;
    });
}

function eliminar(index){
    let confirmar = confirm("¿Estás seguro que deseas eliminar este registro?");

    if(confirmar){
        let lista = JSON.parse(localStorage.getItem("activos")) || [];
        lista.splice(index, 1); // elimina el elemento
        localStorage.setItem("activos", JSON.stringify(lista));
        mostrarDatos();
    }
}