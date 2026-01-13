const fs = require("fs");
const registrar = (nombre, edad, animal, color, enfermedad) => {
  const citas = fs.readFileSync("citas.json", "utf8");
  const citasReset = JSON.parse(citas);
  const nuevaCita = {
    nombre: nombre,
    edad: edad,
    animal: animal,
    color: color,
    enfermedad: enfermedad,
  };
  citasReset.push(nuevaCita);
  fs.writeFileSync("citas.json", JSON.stringify(citasReset));
  console.log("✅ ¡Animalito registrado con éxito!");
};
const leer = () => {
  const citas = fs.readFileSync("citas.json", "utf8");

  console.log("📋 Lista de citas:");
  console.log(JSON.parse(citas));
};
module.exports = { registrar, leer };
