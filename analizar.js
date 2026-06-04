#!/usr/bin/env node
import { parseArgs, styleText } from "node:util";
import { argv, exit } from "node:process";
import { readFile, writeFile } from "node:fs/promises";

const options = {
  file:   { type: "string",  short: "f" },
  output: { type: "string",  short: "o" },
  help:   { type: "boolean", short: "h" },
};

const { values } = parseArgs({ args: argv.slice(2), options, strict: false });

if (values.help || !values.file) {
  console.log(styleText(["bold", "white"], "\nUso:"));
  console.log("  node analizar.js --file <ruta>  [-o <salida>]");
  console.log(styleText("yellow", "\nParámetros:"));
  console.log("  -f, --file    <ruta>   Archivo de texto a analizar (obligatorio)");
  console.log("  -o, --output  <ruta>   Archivo donde guardar el resumen (opcional)");
  console.log("  -h, --help             Muestra este mensaje y finaliza\n");
  exit(0);
}

let contenido;

try {
  contenido = await readFile(values.file, { encoding: "utf-8" });
} catch (error) {
  console.error(styleText("red", `Error al leer el archivo: ${error.message}`));
  exit(1);
}

const lineas     = contenido.split("\n").length;
const palabras   = contenido.trim().split(/\s+/).filter(p => p.length > 0).length;
const caracteres = contenido.length;

console.log(styleText(["green", "bold"], "\nAnálisis completado:"));
console.log(styleText("cyan", "  Líneas:     ") + lineas);
console.log(styleText("cyan", "  Palabras:   ") + palabras);
console.log(styleText("cyan", "  Caracteres: ") + caracteres + "\n");

if (values.output) {
  const resumen =
    `Análisis de: ${values.file}\n` +
    `Líneas:      ${lineas}\n` +
    `Palabras:    ${palabras}\n` +
    `Caracteres:  ${caracteres}\n`;

  try {
    await writeFile(values.output, resumen, { encoding: "utf-8" });
    console.log(styleText("green", `Resumen guardado en: ${values.output}\n`));
  } catch (error) {
    console.error(styleText("red", `Error al escribir el archivo: ${error.message}`));
    exit(1);
  }
}