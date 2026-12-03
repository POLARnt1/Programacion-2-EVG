"use strict";

/* ====================================================================
   PLAYGROUND · DOM y eventos  (Programación 2 · Semana 4)

   Cómo se usa
   1. Abre esta carpeta con Live Server y la consola del navegador (F12).
   2. Escribe tu código DENTRO de los bloques { ... } de cada ejercicio.
      Así dos ejercicios pueden usar el mismo nombre (por ejemplo
      "const lista") sin chocar entre sí.
   3. Los comentarios "// TODO" dicen qué se pide. Bórralos al terminar.
   4. Si la consola dice "Cannot read properties of null", imprime la
      búsqueda con console.log(...): casi siempre el id está mal escrito.
   5. Cada recarga deja la página como al principio. Si un ejercicio
      cambia el DOM, comenta el anterior antes de probar el siguiente.

   Este archivo se carga con defer: los elementos del HTML ya existen.
   ==================================================================== */

console.log("Playground cargado:", document.title);


/* ====================================================================
   DATOS · registro de acceso del laboratorio (semana 3)
   Es un solo texto capturado a mano: hay espacios de más, mayúsculas
   mezcladas, eventos vacíos, matrículas mal escritas y tipos que no existen.
   Está al principio y fuera de los bloques para que lo puedas usar desde cualquiera.
   ==================================================================== */
const registro = " 2024101:entrada;2024102 : Entrada;2024103:ENTRADA;;2024104:entrada ;2024101:salida;abc123:entrada;2024105:Entrada;  2024106 :entrada  ;2024102:SALIDA;2024107:baño;2024108:entrada;2024108:entrada;20241:entrada;2024109:Salida;2024110:entrada;;;2024103:salida;2024111;2024112 : ENTRADA ;20241130:entrada;2024104:salida;2024113:entrada;2024101:entrada;2024114:Comida;2024105:SALIDA ;  ;2024115:entrada;2024106:salida;2024116:entrada ;2024117:entrada;2024110:Salida;2024118:entrada;2024112:salida;2024119 :entrada;2024120:ENTRADA;2024121:entrada;2024113:SALIDA;2024122:entrada ;2024123:entrada";


/* ====================================================================
   LUNES 23 · ¿Qué es el DOM? y tipos de nodos
   ==================================================================== */

// 1. DevTools: cambia el texto del h1 desde app.js.
{
  document.querySelector("h1").textContent = "otro";
}

// 2. Nodos: ¿por qué childNodes y children no miden lo mismo?
{
  const ul = document.getElementById("lista");
console.log(ul.nodeType, ul.nodeName);
// → 1 UL
console.log(ul.childNodes.length, ul.children.length);
// → 7 3
console.log(ul.firstChild.nodeType);
// → 3
console.log(ul.firstElementChild.textContent);
// → Uno
const activo = document.querySelector(".activo");
console.log(activo.previousElementSibling.textContent);
// → Uno
console.log(activo.nextElementSibling.textContent);
// → Tres
console.log(activo.parentElement.id);
// → lista
console.log(activo.closest("ul").tagName);
// → UL 
}

// 3. Navegar el árbol desde el elemento con la clase "activo".
{
console.log(document.querySelector("#lista .activo").textContent);
// → Dos
console.log(document.querySelectorAll("li").length);
// → 3

console.log(document.getElementById("nada"));
// → null
//document.getElementById("nada").textContent;
// → TypeError: Cannot read properties of null
// Sin defer, espera a que el árbol exista:
document.addEventListener("DOMContentLoaded", () => {
  // aquí el DOM ya existe
});
const caja = document.getElementById("caja")
caja.textContent = "<img src=x onerror=alert(1)>";
console.log(caja.innerHTML);
// → &lt;img src=x onerror=onerror=alert(1)&gt;
}


/* ====================================================================
   MARTES 24 · Seleccionar, contenido y crear nodos
   ==================================================================== */

// 4. Predice antes de ejecutar (casos A a D de la diapositiva).
{
//Prediccion A: 2, 2
const v = document.getElementsByTagName("li");
const f = document.querySelectorAll("li");
document.querySelector("li").remove();
console.log(v.length, f.length);
// 2, 3. No salio lo que esperaba, v es una HTMLCollection viva (se actualiza), f es una NodeList estática (se queda en 3)

// Prediccion B: 
const a = document.querySelector(".activo");
console.log(a.nextElementSibling.textContent);
console.log(a.closest("ul").id);

// C
const h = document.querySelector("h1");
console.log(h.nextElementSibling.tagName);
// → depende del HTML base (el siguiente elemento después del h1, por ejemplo UL o P)
console.log(h.nextSibling.nodeType);
// → 3 (el salto de línea entre etiquetas es un nodo de texto)

// D
const c = document.getElementById("caja");
c.textContent = "<b>x</b>";
const a2 = c.children.length;
c.innerHTML = "<b>x</b>";
console.log(a2, c.children.length);
// → 0 1
// textContent lo inserta como texto plano (0 hijos elemento), innerHTML lo interpreta como HTML (1 hijo <b>)

function crearItem(texto, clase = "") {
  const li = document.createElement("li");
  li.textContent = texto;
  if (clase) li.className = clase;
  return li;
}

document.getElementById("lista").append(crearItem("hI", "item"));

let ul = document.getElementById("lista");
console.log(ul.children.length, ["a", "b"])

function tablaDeNotas(alumnos) {
  let tabla = document.createElement("table");
  let encabezado = tabla.insertRow();

  let thNombre = document.createElement("th");
  thNombre.textContent = "Nombre";
  encabezado.appendChild(thNombre);

  let thCalif = document.createElement("th");
  thCalif.textContent = "Calificación";
  encabezado.appendChild(thCalif);

  for (let i = 0; i < alumnos.length; i++) {
    const alumno = alumnos[i];
    const fila = tabla.insertRow();

    fila.insertCell().textContent = alumno.nombre;
    fila.insertCell().textContent = alumno.calif;

    if (alumno.calif < 6) {
      fila.className = "reprueba";
    }
  }

  return tabla;
}
let t = tablaDeNotas([
  { nombre: "Ana", calif: 9 },
  { nombre: "Beto", calif: 5 }
])
console.log(t.rows.length)
console.log(t.rows[2].className)

const a3 = document.getElementById("enlace")
console.log(a3.getAttribute("href"));
// https://example.com
a3.setAttribute("target", "_blank");
console.log(a.hasAttribute("target"))
// true
a3.removeAttribute("target")
console.log(a.hasAttribute("target"))
// false
console.log(a.id, a.href)
// enlace https://example.com

const campo = document.getElementById("nombre");
campo.value= "Beto"
console.log(campo.value, campo.getAttribute("value"))
// Beto Ana
const chk = document.getElementById("acepto")
chk.checked = true;
console.log(chk.checked, chk.hasAttribute("checked"))
// true false



}

// 5. Taller: tres funciones que construyen.
//    crearItem(texto, clase = "")   -> devuelve un <li> (no lo inserta)
//    llenarLista(lista, textos)     -> agrega un <li> por texto con un fragmento y devuelve cuántos agregó
//    tablaDeNotas(alumnos)          -> devuelve una <table>; la fila con calif < 6 lleva la clase "reprueba"
//    Todo texto entra con textContent, nunca con innerHTML.
{
const caja = document.getElementById("caja");
caja.style.backgroundColor = "Tomato";
console.log(caja.getAttribute("style"));
// background-color: Tomato;
caja.dataset.usuarioId = 42;
console.log(caja.getAttribute("data-usuario-id"));
// 42
console.log(typeof caja.dataset.usuarioId);
//string
caja.hidden = true ; //oculta el elemento

//QUE IMPRIME?
//A
const campo = document.getElementById("nombre");
campo.value = "Beto";
console.log(campo.value, campo.getAttribute("value"));
//prediccion: imprime beto 
//ejecucion: 
//B
const chk = document.getElementById("acepto");
chk.checked = true;
console.log(chk.checked, chk.hasAttribute("checked"));
//prediccion: imprime true 
//ejecucion:
//C
const caja2 = document.getElementById("caja");
caja2.classList.add("a" , "b");
caja2.classList.remove("Tarjeta");
console.log(caja2.className);
//prediccion: imprime tarjeta y luego la letra a o b
//ejecucion:
//D
const caja3 = document.getElementById("caja");
console.log(caja3.classList.toggle("X"));
caja3.classList.toggle("X");
//prediccion: imprime caja y luego X 
//ejecucion
}

/* ====================================================================
   MIÉRCOLES 25 · Atributos, classList, style y data-*
   ==================================================================== */

// 6. Predice antes de ejecutar (casos A a D de la diapositiva).
{
  // TODO: value contra getAttribute("value"), checked contra hasAttribute("checked"), toggle...
}

// 7. Taller: tres funciones que cambian la página.
//    alternarTema()                   -> alterna la clase "oscuro" en body y devuelve si quedó puesta
//    mostrarOcultar(id)               -> alterna hidden del elemento; devuelve si quedó visible, o null si no existe
//    dato(id, clave, valor = "n/d")   -> guarda valor en data-clave y devuelve lo guardado (siempre texto)
{
  function alternarTema() {
    let body = document.body;
    body.classList.toggle("oscuro");
    return body.classList.contains("oscuro");
  }
console.log(alternarTema());

  function mostrarOcultar(id) {
    let elemento = document.getElementById(id)
    if (document.getElementById(id) === null) return null
    elemento.classList.toggle(id)

    return elemento.classList.contains(id)
  }

console.log(mostrarOcultar("caja"))
console.log(mostrarOcultar("caja"))
console.log(mostrarOcultar("nada"))

  function dato(id, clave, valor = "n/d") {
    let data = document.getElementById(id)
    data.dataset[clave] = valor
    return data.dataset[clave]
  }

console.log(dato("caja","usuarioId", 42))

const btn = document.getElementById("btn")
const salida = document.getElementById("salida")
let clics = 0;
btn.addEventListener("click", () => {
  clics++
  salida.textContent = `clics: ${clics}`;
})
btn.click(); //simula un clic
btn.click();
console.log(salida.textContent); // Clics: 2


// btn.addEventListener("click", saludar);
//btn.addEventListener("click", () => { saludar("Ana")
};


//const lista = document.getElementById("lista")
//lista.addEventListener("click", (e) => {
//  if (!li) return;
//  li.classList.toggle("activo")
//})
//  lista.children[0].click() // clic en "uno"
const nuevo = document.createElement("li")
lista.append(nuevo)
nuevo.click(lista.querySelectorAll(".activo").length) // 3

/* ====================================================================
   JUEVES 26 · Eventos
   ==================================================================== */

// 8. Predice antes de ejecutar (casos A a D de la diapositiva). Usa btn y lista.
{
    // Prediccion A: 1
    let n = 0;
    const sube = () => { n++; };
    btn.addEventListener("click", sube());
    btn.click(); btn.click();
    console.log(n);
    // Resultado: 1 , con parentesis, sube() se ejecuta. Ahi n pasa a 1. Al boton le llega lo que devuelve sube(), que es undefined asi que el boton no queda con nada que hacer y los dos clics no suben nada

    // Prediccion B: 2
    let n2 = 0;
    const sube2 = () => { n2++; };
    btn.addEventListener("click", sube2);     // sin paréntesis
    btn.click(); btn.click();
    console.log(n2);
    // Resultado: 2, el boton la ejecuta cada vez que alguien hace clic: dos clics, dos veces n++

    // Prediccion C: null
    lista.addEventListener("click", (e) => {
      e.target.closest("li").classList.toggle("activo");
    });
    lista.children[1].click();
    console.log(lista.querySelector(".activo"));
    // Resultado: null , children[1] que ya tenia la clase "activo" al quedar sin la clase, querySelector no encuentra nada y devuelve null

    // Prediccion D: lista documento
    document.addEventListener("click", () => console.log("documento"));
    lista.addEventListener("click", () => console.log("lista"));
    lista.children[0].click();
    // Resultado: lista documento , se sube desde el elemento donde ocurrió hacia la variable padre
}

// 9. Taller: contador, tema y detalle (zona "Contador, tema y detalle").
//    ids: menos, mas, num  |  tema  |  det, detalle
//    - El contador no baja de 0 y el número entra con textContent.
//    - El botón de tema alterna la clase "oscuro" en body (el CSS ya existe).
//    - El botón de detalle muestra u oculta el párrafo con hidden
//      y cambia su propio texto entre "Mostrar" y "Ocultar".
{
 let contador = 0;
 const num = document.getElementById("num");
 document.getElementById("mas").addEventListener("click", () => {
   contador++;
   num.textContent = contador;
 })
 document.getElementById("menos").addEventListener("click", () => {
   if (contador > 0) {
     contador--;
     num.textContent = contador;
   }
 })
document.getElementById("mas").click(); document.getElementById("mas").click(); document.getElementById("menos").click();
console.log(num.textContent)

 document.getElementById("tema").addEventListener("click", () => {
    document.body.classList.toggle("oscuro")
  });
document.body.className = ""
  tema.click()
  console.log(document.body.className)
  tema.click()
  console.log(document.body.className)

  const botonDetalle = document.getElementById("det");
  const detalle = document.getElementById("detalle");
  botonDetalle.addEventListener("click", () => {
    detalle.hidden = !detalle.hidden
    if (detalle.hidden) {
      botonDetalle.textContent = "Mostrar"
    } else {
      botonDetalle.textContent = "Ocultar"
    }
  });
botonDetalle.click()
  console.log(detalle.hidden, botonDetalle.textContent)
  botonDetalle.click()
  console.log(detalle.hidden, botonDetalle.textContent)
}

// 10. Delegación: un solo escuchador en la lista de la página base.
{
  // TODO: lista.addEventListener("click", (e) => { const li = e.target.closest("li"); ... });
}


/* ====================================================================
   VIERNES 27 · Formularios y validación
   ==================================================================== */

// 11. Taller: validarRegistro(nombre, edad)  (función pura: no toca el DOM)
//     Devuelve "Falta el nombre", "Edad entre 1 y 120" o "Bienvenido, <nombre>".
//     Recuerda: la edad llega como texto; Number("") es 0.
{
  // TODO: function validarRegistro(nombre, edad) { ... }
  // Casos: ("", "20")  ("Ana", "150")  ("Ana", "")  ("Ana", "abc")  ("Ana", "0")  ("Ana", "1")  ("Ana", "120")  ("Ana", "121")
}

// 12. El formulario #reg: preventDefault, llama a validarRegistro y muestra
//     el resultado en #mensaje con textContent. Clase "error" o "ok" con
//     classList.toggle(clase, condición).
{
  // TODO: document.getElementById("reg").addEventListener("submit", (e) => { e.preventDefault(); ... });
}


/* ====================================================================
   TALLER · Lista dinámica (base de la Tarea 4)
   ids: nuevo, agregar, aviso, tareas, pend
   - No acepta texto vacío (aviso con textContent).
   - Crea el li, limpia el campo y devuelve el foco con focus().
   - Un solo escuchador en #tareas: clic alterna "hecho"; el botón × borra.
   - El texto "n pendientes" se actualiza con cada cambio ("1 pendiente" en singular).
   Prueba con: Leer, Escribir y <b>x</b> (debe verse como texto).
   ==================================================================== */
{
  // TODO
}


/* ====================================================================
   RETO · El laboratorio, ahora en pantalla
   ids: lab-form, matricula, lab-msg, lab-cont, dentro
   Reutiliza tus funciones de la semana 3: esMatriculaValida, decidirAcceso,
   limpiarEventos y quienEstaDentro. Pégalas aquí dentro del bloque.
   Capacidad: 12.
   1. dibujar(dentro)   -> un li por matrícula con botón Salir (data-matricula) y el contador "n / 12"
   2. registrar         -> submit, preventDefault, decidirAcceso y mensaje con textContent
   3. salir             -> un solo escuchador en #dentro (delegación y dataset)
   4. estado visual     -> clase "lleno" en el contador; "ok" o "error" en el mensaje
   5. arranque          -> la lista inicial sale de quienEstaDentro(limpiarEventos(registro))
   ==================================================================== */
{
  // TODO
}


/* ====================================================================
   ZONA LIBRE
   Practica aquí lo que quieras. Los elementos #libre y #tabla-destino
   están vacíos para que construyas sin tocar los demás ejercicios.
   ==================================================================== */
{
  // TODO
}
