let pantalla = document.getElementById("pantalla");
function agregar(valor) {
 pantalla.value += valor;
}
function limpiar() {
 pantalla.value = "";
}
function calcular() {
 try {
  let resultado = eval(pantalla.value);
  // Verificar si el resultado es inválido (Infinity, NaN, etc.)
  if (!isFinite(resultado) || isNaN(resultado)) {
   pantalla.value = "Error";
  } else {
   pantalla.value = resultado;
  }
 } catch (error) {
  pantalla.value = "Error";
 }
}
// Nueva función para borrar el último dígito (del mensaje anterior)
function borrarUltimo() {
 pantalla.value = pantalla.value.slice(0, -1);
}