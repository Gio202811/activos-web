<?php

?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Ingreso de Activos</title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body>

<div class="contenedor">

    <div class="formulario">
        <h2 class="titulo">Ingreso de Activos</h2>

        <form id="formActivos" class="form">

            <label class="label">Código</label>
            <input type="text" name="codigo" class="input" required>

            <label class="label">Descripción</label>
            <input type="text" name="descripcion" class="input" required>

            <label class="label">Marca</label>
            <input type="text" name="marca" class="input">

            <label class="label">Modelo</label>
            <input type="text" name="modelo" class="input">

            <label class="label">Serie</label>
            <input type="text" name="serie" class="input">

            <label class="label">Stock mínimo</label>
            <input type="number" name="stockMinimo" class="input">

            <label class="label">Existencias</label>
            <input type="number" name="existencias" class="input">

            <label class="label">Precio</label>
            <input type="number" step="0.01" name="precio" class="input">

            <button type="submit" class="btn">Guardar</button>

        </form>
    </div>

    <div class="tabla-contenedor">
        <h2 class="titulo">Listado de Activos</h2>

        <table class="tabla">
            <thead>
                <tr>
                    <th>Código</th>
                    <th>Descripción</th>
                    <th>Marca</th>
                    <th>Modelo</th>
                    <th>Serie</th>
                    <th>Stock</th>
                    <th>Existencias</th>
                    <th>Precio</th>
                </tr>
            </thead>
            <tbody id="tablaDatos"></tbody>
        </table>
    </div>

</div>

<script src="js/script.js"></script>
</body>
</html>