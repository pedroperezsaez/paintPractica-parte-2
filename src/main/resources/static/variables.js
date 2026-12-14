export const canvas = document.getElementById("canvas");
export const ctx = canvas.getContext("2d");
export const figuras = [];
export const formulario = document.getElementById("form");

export const estado = {
  relleno: false,
  creando: false,
  figuraSeleccionada: null,
  tipoFigura: "",
  figuraEnCreacion: null,
  figuraMoviendose: null,
  ultimoPunto: null,
  yaRegistrado: false,
  color: '#ff0000',
  figurasSeleccionadas: [],
   portapapeles: [],
   cuentagotas: false,
     coloresRecientes: []
};
export const historial = {
  deshacer: [],
  rehacer: [],
  entradas: []
};

const datosCanvas = document.getElementById("canvas-datos");
export let idCanvas = "0";
export let viendoVersion = false;
export let esEditor = false;

if (datosCanvas !== null) {
  idCanvas = datosCanvas.getAttribute("data-id");
  viendoVersion = datosCanvas.getAttribute("data-version") !== "0";
  esEditor = datosCanvas.getAttribute("data-editor") === "true";
}