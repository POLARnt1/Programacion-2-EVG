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

console.log(document.querySelector("#lista .activo").textContent);
// → Dos
console.log(document.querySelectorAll("li").length);
// → 3

console.log(document.getElementById("nada"));
// → null
document.getElementById("nada").textContent;
// → TypeError: Cannot read properties of null
// Sin defer, espera a que el árbol exista:
document.addEventListener("DOMContentLoaded", () => {
  // aquí el DOM ya existe
});

const caja = document.getElementById("caja")
caja.textContent = "<img src=x onerror=alert(1)>";
console.log(caja.innerHTML);
// → &lt;img src=x onerror=onerror=alert(1)&gt;