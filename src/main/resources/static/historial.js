import { canvas, figuras, estado, historial } from './variables.js';
import { dibujar, dibujarLista, actualizarLista, limpiarSeleccion } from './figuras.js';
import { guardar } from './local.js';

function copiarFigura(figura) {
  return JSON.parse(JSON.stringify(figura));
}

function copiarFiguras(lista) {
  return JSON.parse(JSON.stringify(lista));
}

function fechaActual() {
  return new Date().toLocaleString('es-ES');
}

function aplicarFiguras(lista) {
  figuras.length = 0;

  for (const figura of lista) {
    figuras.push(copiarFigura(figura));
  }

   limpiarSeleccion();
  actualizarLista();
  dibujar();
  guardar();
  //pintarHistorial();
}

export function pintarHistorial() {
  const divHistorial = document.getElementById('historial');

  let html = '<h4>Historial</h4>';
  html +=
    '<p>' +
    historial.deshacer.length +
    '/' +
    historial.entradas.length +
    '</p>';
  html += '<ul class="list-unstyled">';

  const posicionActual = historial.deshacer.length;
  const actual = posicionActual - 1;

  for (let i = 0; i < historial.entradas.length; i++) {
    const entrada = historial.entradas[i];

    let clase = '';
    if (i === actual) {
      clase = 'bg-black text-white';
    } else if (i < posicionActual) {
      clase = 'text-primary';
    } else {
      clase = 'text-secondary';
    }

    html +=
      '<li class="' +
      clase +
      '">' +
      entrada.fecha +
      ' - ' +
      entrada.texto +
      '</li>';
  }

  html += '</ul>';
  divHistorial.innerHTML = html;
}

export function guardarHistorial(texto) {
  const fecha = fechaActual();

  historial.deshacer.push({
    figuras: copiarFiguras(figuras),
    texto: texto,
    fecha: fecha,
  });

  historial.rehacer.length = 0;
  historial.entradas.push({ texto: texto, fecha: fecha });

  //pintarHistorial();
}

export function deshacer() {
  if (historial.deshacer.length === 0) {
    return;
  }

  const entrada = historial.deshacer.pop();

  historial.rehacer.push({
    figuras: copiarFiguras(figuras),
    texto: entrada.texto,
    fecha: entrada.fecha,
  });

  aplicarFiguras(entrada.figuras);
}

export function rehacer() {
  if (historial.rehacer.length === 0) {
    return;
  }

  const entrada = historial.rehacer.pop();

  historial.deshacer.push({
    figuras: copiarFiguras(figuras),
    texto: entrada.texto,
    fecha: entrada.fecha,
  });

  aplicarFiguras(entrada.figuras);
}

window.addEventListener('keydown', function (event) {
  if (event.ctrlKey === false) {
    return;
  }

  if (event.key === 'z') {
    deshacer();
  } else if (event.key === 'y') {
    rehacer();
  }
});

export function dibujarMiniaturas() {
  const miniaturas = document.querySelectorAll('.miniatura');

  for (const miniatura of miniaturas) {
    const texto = miniatura.getAttribute('data-figuras');

    if (texto === null || texto === '') {
      continue;
    }

    const lista = JSON.parse(texto);
    const ctx = miniatura.getContext('2d');

    ctx.scale(miniatura.width / canvas.width, miniatura.height / canvas.height);
    ctx.lineWidth = 4;
    dibujarLista(lista, ctx);
  }
}

dibujarMiniaturas();