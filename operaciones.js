const fs = require("fs");

const registrar = (nombre, edad, animal, color, enfermedad) => {
  const citas = JSON.parse(fs.readFileSync("citas.json", "utf8"));

  const nuevaCita = {
    nombre,
    edad,
    animal,
    color,
    enfermedad,
  };

  citas.push(nuevaCita);
  fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2));
  console.log("✅ Cita registrada con éxito!");
};

const leer = () => {
  const citas = JSON.parse(fs.readFileSync("citas.json", "utf8"));
  console.log("📋 Listado de citas registradas:");
  console.log(citas);
};

// Exportamos las funciones para usarlas en index.js
module.exports = { registrar, leer };