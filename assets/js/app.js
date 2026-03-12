const chalk = require("chalk");
const dayjs = require("dayjs");

const fechaActual = dayjs().format("DD/MM/YYYY HH:mm:ss");

console.log(`Fecha y hora actual: ${fechaActual}`);
console.log(chalk.green("Bienvenido a la aplicacion de Node.js"));
console.log(chalk.yellow(`Mensaje adicional con fecha y hora actual: ${fechaActual}`));
