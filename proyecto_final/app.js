"use strict";
function iniciar() {

// PRODUCTOS 
  const productos = [
    { id: 1, nombre: "Minecraft", categoria: "Aventura", precio: 549, stock: 10 },
    { id: 2, nombre: "GTA VI", categoria: "Acción", precio: 1499, stock: 5 },
    { id: 3, nombre: "Tel Aviv Simulator", categoria: "Indie", precio: 199, stock: 7 },
    { id: 4, nombre: "Life is Strange", categoria: "Aventura", precio: 349, stock: 6 },
    { id: 5, nombre: "Balatro", categoria: "Indie", precio: 249, stock: 8 },
    { id: 6, nombre: "Helldivers II", categoria: "Acción", precio: 699, stock: 4 },
    { id: 7, nombre: "Deltarune", categoria: "Aventura", precio: 199, stock: 9 },
    { id: 8, nombre: "Doom Eternal", categoria: "Acción", precio: 499, stock: 2 },
    { id: 9, nombre: "Dark Souls 2", categoria: "Acción", precio: 799, stock: 5 }
  ]

const categorias = ["Acción", "Aventura", "Indie"];
const carrito = []      
const codigosGenerados = []; 
let descuento = 0                          

const contenedorPrincipal = document.querySelector("main")
const campoBusqueda = document.querySelector("#campoBusqueda")
const selectCategoria = document.querySelector("#selectCategoria")
const msgCatalogo = document.querySelector("#msgCatalogo")
const catalogo = document.querySelector("#catalogo")
const listaCarrito = document.querySelector("#listaCarrito")
const textoTotal = document.querySelector("#total")
const msgCarrito = document.querySelector("#msgCarrito")
const campoCupon = document.querySelector("#campoCupon")
const botonCupon = document.querySelector("#botonCupon")
const msgCupon = document.querySelector("#msgCupon")
const botonFinalizar = document.querySelector("#botonFinalizar")
const codigoPedido = document.querySelector("#codigoPedido")
const cuerpoResumen = document.querySelector("#cuerpoResumen")

  function crear(etiqueta, texto, clase) {
    const elemento = document.createElement(etiqueta);
    elemento.textContent = texto
    if (clase) {
      elemento.classList.add(clase)
    }
    return elemento;
  }

  function formatoPrecio(numero) {
    return "$" + numero.toFixed(2)
  }

// LIMPIAR, MENSAJES Y BUSQUEDA
  function limpiar(elemento) {
    while (elemento.firstChild) {
  elemento.firstChild.remove()
    }
  }

  function mostrarMensaje(elemento, texto, tipo) {
  elemento.textContent = texto
  elemento.classList.remove("ok", "error");
    if (tipo) {
      elemento.classList.add(tipo);
    }
  }

  function buscarProducto(id) {
    return productos.find(function (producto) {
      return producto.id === id;
    });// SIIX SEVEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEN JEJEJJE ✡️✡️✡️
  } 

  function filtrarProductos(productos, texto, categoria = "todas") {
    const busqueda = texto.trim().toLowerCase();
    return productos.filter(function (producto) {
      const coincideTexto = producto.nombre.toLowerCase().includes(busqueda);
      const coincideCategoria = categoria === "todas" || producto.categoria === categoria;
      return coincideTexto && coincideCategoria;
    });
  }

  // TOTAL CON DESCUENTO
  function calcularTotal(carrito, descuento = 0) {
    let suma = 0;
    for (const linea of carrito) {
      suma += linea.precio * linea.cantidad;
    }
    return Math.round(suma * (1 - descuento) * 100) / 100;
  }

//DESCUENTOS CON CODIGO
  function descuentoPorCupon(codigo) {
    const limpio = codigo.trim().toUpperCase()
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

  // CODIGO DE PEDIDO
  function generarCodigo() {
    let codigo;
    do {
      const numero = Math.floor(Math.random() * 10000);
      codigo = "PED-" + String(numero).padStart(4, "0"); 
    } while (codigosGenerados.includes(codigo)); 
    return codigo;
  }

// FILTROS Y BUSQUEDA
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

// MOSTRAR CARRITO
  function dibujarCarrito() {
    limpiar(listaCarrito);

    if (carrito.length === 0) {
      listaCarrito.append(crear("li", "Tu carrito está vacío.", "ayuda"));
    }
for (const linea of carrito) {
      const fila = crear("li", "", "linea");
      fila.dataset.id = linea.id;
    const boton = crear("button", "Quitar", "boton");
      boton.type = "button";
      boton.classList.add("boton-gris");
      boton.dataset.accion = "quitar";

      fila.append(
        crear("span", linea.nombre, "nombre"),
        crear("span", "x" + linea.cantidad),
        crear("span", formatoPrecio(linea.precio * linea.cantidad)),
        boton
      );
      listaCarrito.append(fila);
    }
  textoTotal.textContent = formatoPrecio(calcularTotal(carrito, descuento));
  }

  // SUBTOTAL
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
//ACTUALIZA LA PAGINA SIN PRESIONAR F5
  function actualizarCarrito() {
    dibujarCarrito();
    dibujarResumen();
  }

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

  function quitar(id) {
    const posicion = carrito.findIndex(function (item) {
      return item.id === id;
    });
    if (posicion === -1) {
      return;
    }
    carrito[posicion].cantidad--;
    if (carrito[posicion].cantidad === 0) {
      carrito.splice(posicion, 1); 
    }
    mostrarMensaje(msgCarrito, "", "");
    actualizarCarrito();
  }

  function alHacerClick(evento) {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton) {
      return;
    }
  const contenedor = boton.closest("[data-id]"); 
  const id = Number(contenedor.dataset.id);
    if (boton.dataset.accion === "agregar") {
      agregar(id);
    } else {
      quitar(id);
    }
  }

// CUPON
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
    dibujarCarrito();
    mostrarMensaje(msgCarrito, "Pedido finalizado. Tu código es " + codigo + ".", "ok");
  }

  for (const nombre of categorias) {
const opcion = document.createElement("option");
    opcion.value = nombre
    opcion.textContent = nombre
    selectCategoria.append(opcion);
  }

  dibujarCatalogo();
  actualizarCarrito();

  campoBusqueda.addEventListener("input", dibujarCatalogo)
  selectCategoria.addEventListener("change", dibujarCatalogo)
  contenedorPrincipal.addEventListener("click", alHacerClick)
botonCupon.addEventListener("click", aplicarCupon)
botonFinalizar.addEventListener("click", finalizarPedido)
} iniciar()
