# Reporte de programación — NETA STORE

| | |
|---|---|
| **Integrante 1** | Emmanuel Velez Garcia — Matrícula 32890 |
| **Integrante 2** | Aly Maryana Jaimes Camara — Matrícula 27660 |
| **Tema de la tienda** | NETA STORE — tienda de videojuegos |
| **Fecha de entrega** | Viernes 4 de diciembre de 2026 |

**Archivos del proyecto:** `index.html` (estructura), `estilos.css` (diseño) y `app.js` (toda la lógica).

---

## 1. Diseño visual

La interfaz sigue el sistema de diseño **Spectr**, definido como variables CSS en `:root` de `estilos.css`: fondo casi negro (`#0D0D0D`), superficies `#171717`, texto claro (`#FAFAFA`) y color principal morado (`#894DEF`) para los botones de acción. Todos los elementos tienen esquinas rectas (`border-radius: 0`) y se usa Inter para el texto y JetBrains Mono para etiquetas y el código de pedido. La página es responsiva: en pantallas de 1024 px o más el catálogo y el carrito se muestran en dos columnas.

![catalogo](capturas/CATALOGO.png)
---

## 2. Funcionalidades

Los datos de los productos están en un arreglo de objetos (`id`, `nombre`, `categoria`, `precio`, `stock`) en `JEJESIXSEVEN.js`, líneas 6-15. Toda la página se dibuja desde JavaScript con `createElement`, sin recargar.

### 2.1 Catálogo
- **Qué hace:** muestra una tarjeta por producto con su categoría, nombre, precio, stock y un botón "Agregar". Se llena el menú de categorías a partir del arreglo `categorias`.
- **Archivo / función:** `JEJESIXSEVEN.js` → `dibujarCatalogo()` (líneas 114-143).
- **Código:**
```js
function dibujarCatalogo() {
  const lista = filtrarProductos(productos, campoBusqueda.value, selectCategoria.value);
  const fragmento = document.createDocumentFragment();
  limpiar(catalogo);

  for (const producto of lista) {
    const tarjeta = crear("article", "", "tarjeta");
    tarjeta.dataset.id = producto.id;

    const boton = crear("button", "Agregar", "boton");
    boton.type = "button";
    boton.dataset.accion = "agregar";

    tarjeta.append(
      crear("p", producto.categoria, "etiqueta"),
      crear("h3", producto.nombre),
      crear("p", formatoPrecio(producto.precio), "precio"),
      crear("p", "Stock: " + producto.stock, "stock"),
      boton
    );
    fragmento.append(tarjeta);
  }
  catalogo.append(fragmento);

  if (lista.length === 0) {
    mostrarMensaje(msgCatalogo, "No encontramos productos con esa búsqueda.", "error");
  } else {
    mostrarMensaje(msgCatalogo, "", "");
  }
}
```
![catalogo](capturas/CATALOGO.png)

### 2.2 Búsqueda y filtro
- **Qué hace:** mientras se escribe en el campo de búsqueda o se cambia la categoría, el catálogo se vuelve a dibujar solo con los productos que coinciden. Ambos filtros se combinan y no distinguen mayúsculas. Si no hay coincidencias muestra un mensaje.
- **Archivo / función:** `JEJESIXSEVEN.js` → `filtrarProductos()` (líneas 70-77); los eventos `input` y `change` están en las líneas 311-312.
- **Código:**
```js
function filtrarProductos(productos, texto, categoria = "todas") {
  const busqueda = texto.trim().toLowerCase();
  return productos.filter(function (producto) {
    const coincideTexto = producto.nombre.toLowerCase().includes(busqueda);
    const coincideCategoria = categoria === "todas" || producto.categoria === categoria;
    return coincideTexto && coincideCategoria;
  });
}
```
![catalogo](capturas/CATEGORIA.png)
![catalogo](capturas/BUSQUEDA.png)

### 2.3 Carrito
- **Qué hace:** permite agregar productos (suma 1 unidad cada vez) y quitarlos (resta 1 unidad; si llega a 0 se elimina la línea). No deja agregar más unidades que el stock del producto. Muestra el total con 2 decimales.
- **Archivo / función:** `JEJESIXSEVEN.js` → `agregar()` (206-231), `quitar()` (233-247), `dibujarCarrito()` (146-172) y `calcularTotal()` (79-85). Un solo `click` en `<main>` atiende todos los botones (`alHacerClick()`, 249-263).
- **Código:**
```js
function agregar(id) {
  const producto = buscarProducto(id);
  const linea = carrito.find(function (item) {
    return item.id === id;
  });
  const cantidadActual = linea ? linea.cantidad : 0;

  if (cantidadActual >= producto.stock) {
    mostrarMensaje(msgCarrito, "No hay más stock de " + producto.nombre + ".", "error");
    return;
  }

  if (linea) {
    linea.cantidad++;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: producto.precio,
      cantidad: 1
    });
  }
  mostrarMensaje(msgCarrito, producto.nombre + " agregado.", "ok");
  actualizarCarrito();
}
```
![catalogo](capturas/CUPON.png)

### 2.4 Cupones
- **Qué hace:** el usuario escribe un código y, si es válido, se aplica un porcentaje de descuento al total. No importa si se escribe en mayúsculas o minúsculas ni si hay espacios. Si el código está vacío o no existe, muestra un mensaje de error y no se aplica descuento.
- **Cupones válidos:** `TELAVIV` (67 %), `NAVIDAD20` (20 %), `NOUSOMODOCLARO` (30 %) y `JEJESIXSEVEN` (25 %).
- **Archivo / función:** `JEJESIXSEVEN.js` → `descuentoPorCupon()` (87-101) y `aplicarCupon()` (266-277).
- **Código:**
```js
function descuentoPorCupon(codigo) {
  const limpio = codigo.trim().toUpperCase();
  switch (limpio) {
    case "TELAVIV":
      return 0.67;
    case "NAVIDAD20":
      return 0.20;
    case "NOUSOMODOCLARO":
      return 0.30;
    case "JEJESIXSEVEN":
      return 0.25;
    default:
      return 0;
  }
}
```
```js
function aplicarCupon() {
  const codigo = campoCupon.value;
  descuento = descuentoPorCupon(codigo);

  if (descuento === 0) {
    const texto = codigo.trim() === "" ? "Escribe un código de cupón." : "El cupón no es válido.";
    mostrarMensaje(msgCupon, texto, "error");
  } else {
    mostrarMensaje(msgCupon, "Cupón aplicado: " + Math.round(descuento * 100) + " % de descuento.", "ok");
  }
  dibujarCarrito();
}
```
![catalogo](capturas/CUPON.png)

### 2.5 Código de pedido
- **Qué hace:** al finalizar el pedido genera un código con el formato `PED-0000`, con un número aleatorio de 4 dígitos. Se guardan los códigos generados en un arreglo y se repite el sorteo si el código ya existe, así nunca se repite. Después se vacía el carrito y se quita el cupón.
- **Archivo / función:** `JEJESIXSEVEN.js` → `generarCodigo()` (104-111) y `finalizarPedido()` (279-299).
- **Código:**
```js
function generarCodigo() {
  let codigo;
  do {
    const numero = Math.floor(Math.random() * 10000);
    codigo = "PED-" + String(numero).padStart(4, "0");
  } while (codigosGenerados.includes(codigo));
  return codigo;
}
```
```js
function finalizarPedido() {
  if (carrito.length === 0) {
    mostrarMensaje(msgCarrito, "El carrito está vacío. Agrega productos primero.", "error");
    return;
  }

  const codigo = generarCodigo();
  codigosGenerados.push(codigo);
  codigoPedido.textContent = codigo;

  while (carrito.length > 0) {
    carrito.pop();
  }

  descuento = 0;
  campoCupon.value = "";
  mostrarMensaje(msgCupon, "", "");

  actualizarCarrito();
  mostrarMensaje(msgCarrito, "Pedido finalizado. Tu código es " + codigo + ".", "ok");
}
```
![catalogo](capturas/CUPON.png)

### 2.6 Resumen por categoría
- **Qué hace:** una tabla que, por cada categoría con productos en el carrito, muestra el número de unidades y el subtotal. Las categorías sin productos no aparecen.
- **Archivo / función:** `JEJESIXSEVEN.js` → `dibujarResumen()` (175-199).
- **Código:**
```js
function dibujarResumen() {
  limpiar(cuerpoResumen);

  for (const categoria of categorias) {
    let unidades = 0;
    let subtotal = 0;

    for (const linea of carrito) {
      if (linea.categoria === categoria) {
        unidades += linea.cantidad;
        subtotal += linea.precio * linea.cantidad;
      }
    }

    if (unidades > 0) {
      const fila = document.createElement("tr");
      fila.append(
        crear("td", categoria),
        crear("td", String(unidades)),
        crear("td", formatoPrecio(subtotal))
      );
      cuerpoResumen.append(fila);
    }
  }
}
```
![catalogo](capturas/PEDIDO.png)

---

## 3. Tabla de cumplimiento de la rúbrica

| Criterio | Evidencia |
|---|---|
| Catálogo de productos con nombre, categoría, precio y stock | `productos` (líneas 6-15) y `dibujarCatalogo()` (114-143); captura `catalogo.png` |
| Búsqueda por texto y filtro por categoría | `filtrarProductos()` (70-77), eventos en líneas 311-312; pruebas 11, 12 y 13 |
| Carrito: agregar, quitar, cantidades y total | `agregar()` (206-231), `quitar()` (233-247), `calcularTotal()` (79-85); pruebas 1, 8 y 9 |
| No permitir pasarse del stock | Condición `cantidadActual >= producto.stock` en la línea 213; prueba 2 |
| Cupones válidos e inválidos | `descuentoPorCupon()` (87-101), `aplicarCupon()` (266-277); pruebas 3, 4, 5 y 6 |
| Código de pedido único | `generarCodigo()` con `do...while` (104-111); pruebas 10 y 14 |
| Carrito vacío no permite finalizar | `finalizarPedido()`, validación en la línea 280; prueba 7 |
| Resumen por categoría | `dibujarResumen()` (175-199); prueba 8 |
| La página se actualiza sin refrescar | `actualizarCarrito()` (201-204), llamada en las líneas 230, 246, 297 y 309 |

---

## 4. Pruebas

| # | Entrada | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| 1 | Agregar "Minecraft" una vez | Aparece en el carrito y el total es $549.00 | Carrito: Minecraft x1 $549.00; total $549.00; mensaje "Minecraft agregado."; resumen: Aventura, 1 unidad, $549.00 |
| 2 | Agregar "Doom Eternal" 3 veces (stock = 2) | La 3.ª vez se rechaza con un mensaje de error | Se quedó en x2 ($998.00) y mostró "No hay más stock de Doom Eternal." |
| 3 | Cupón falso `FALSO123` con 1 Minecraft | Mensaje de cupón no válido y el total no cambia | "El cupón no es válido."; total $549.00 |
| 4 | Cupón vacío (solo espacios) | Pide escribir un código | "Escribe un código de cupón." |
| 5 | Cupón `navidad20` (minúsculas) con 1 Minecraft | 20 % de descuento: $439.20 | "Cupón aplicado: 20 % de descuento."; total $439.20 |
| 6 | Cupón `TELAVIV` con 1 Minecraft | 67 % de descuento: $181.17 | "Cupón aplicado: 67 % de descuento."; total $181.17 |
| 7 | Finalizar pedido con el carrito vacío | No genera código y avisa que está vacío | "El carrito está vacío. Agrega productos primero."; sin código |
| 8 | 2 Minecraft + 1 GTA VI + 1 Balatro | Resumen por categoría correcto | Acción: 1 ud. $1499.00; Aventura: 2 uds. $1098.00; Indie: 1 ud. $249.00; total $2846.00 |
| 9 | 2 Minecraft y presionar "Quitar" dos veces | Baja a x1 y luego queda vacío | Primero x1 ($549.00); después "Tu carrito está vacío." y total $0.00 |
| 10 | Minecraft + Deltarune, cupón `JEJESIXSEVEN` y finalizar | Genera código `PED-####`, vacía carrito, total y cupón, y limpia el resumen | Código generado (formato `PED-####`); carrito vacío; total $0.00; campo de cupón vacío; tabla de resumen vacía; mensaje "Pedido finalizado. Tu código es PED-####." |
| 11 | Buscar "doom" | Solo aparece Doom Eternal | Solo se mostró Doom Eternal |
| 12 | Buscar "zzz" | Catálogo vacío con mensaje | 0 tarjetas y "No encontramos productos con esa búsqueda." |
| 13 | Filtrar categoría "Indie" | Solo productos Indie | Tel Aviv Simulator y Balatro |
| 14 | Hacer 5 pedidos seguidos | Códigos distintos | 5 códigos diferentes |

---

## 5. Conclusión

Lo más difícil del proyecto fue lograr que la página se actualizara sola, sin necesidad de refrescarla. Al principio cada acción (agregar un producto, quitarlo, aplicar un cupón o finalizar el pedido) cambiaba los datos en el programa, pero lo que se veía en pantalla se quedaba igual hasta recargar la página, y eso hacía parecer que algo no había funcionado.

La solución fue crear una función encargada de actualizar la pantalla, `actualizarCarrito()`, que vuelve a dibujar la lista del carrito, el total y el resumen por categoría con los datos más recientes. Después hicimos que cada función que modifica algo (`agregar()`, `quitar()` y `finalizarPedido()`) llame a esa función al terminar, y también se llama una vez al iniciar la página. Así cualquier cambio se refleja al instante, sin repetir código en cada función y sin refrescar. El catálogo funciona igual con la búsqueda y el filtro: cada vez que el usuario escribe o cambia la categoría, se vuelve a dibujar con `dibujarCatalogo()`. Tener un solo lugar que actualiza la vista también nos facilitó encontrar errores y mantener el código ordenado.
