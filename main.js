const nombre = prompt("Ingresa tu nombre:");
const edad = parseInt(prompt("Ingresa tu edad:"));
const pass = prompt("Ingresa tu contraseña:");

if (nombre === null) {
  console.log("ERROR: debes ingresar un nombre.");
} else if (edad < 18) {
  console.log("Acceso denegado!");
} else if (pass < 6) {
  console.log("Contraseña invalida, debe tener almenos 6 caracteres.");
} else {
  console.log(
    `Bienvenid@ ${nombre}, tu edad es: ${edad} y tu pasword es : ${pass}.`,
  );
  let edad_modificada = edad + 10;
  console.log(`Dentro de 10 años tu edad sera: ${edad_modificada}.`);
}

