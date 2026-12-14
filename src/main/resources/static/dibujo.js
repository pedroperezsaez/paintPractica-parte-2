import { canvas, ctx, figuras, formulario, estado, esEditor } from './variables.js';
import { guardar } from './local.js';
import { guardarHistorial } from './historial.js';
import {
  crearContorno,
  dibujar,
  actualizarLista,
  ponerNombre,
  cambiarTamano,
  clickFigura, estaSeleccionada, seleccionarSola, marcarDesmarcar, limpiarSeleccion,
                 moverFigura,
} from './figuras.js';

function buscarFigura(posicion) {
  ctx.lineWidth = 8;
  let encontrado = null;

  for (const figura of figuras) {
    const contorno = crearContorno(figura);

    let dentro;
    if (figura.tieneRelleno) {
      dentro = ctx.isPointInPath(contorno, posicion.x, posicion.y);
    } else {
      dentro = ctx.isPointInStroke(contorno, posicion.x, posicion.y);
    }

    if (dentro) {
      encontrado = figura;
    }
  }

  ctx.lineWidth = 1;
  return encontrado;
}

function mostrarOpciones() {
  formulario.innerHTML = `
    <div>
      <input type="checkbox" id="relleno">
      <label for="relleno">Con relleno</label>
    </div>
    <div>
      <label for = "color">Color</label>
      <input type="color" id="color">
    </div>
  `;
  document.getElementById('color').value = estado.color;
  document.getElementById('relleno').checked = estado.relleno;

  estado.creando = true;

  const casilla = document.getElementById('relleno');

  casilla.addEventListener('change', function () {
    if (casilla.checked) {
      estado.relleno = true;
    } else {
      estado.relleno = false;
    }
    guardar();
  });

   const selectorColor = document.getElementById('color');
   selectorColor.addEventListener('change', function () {
     cambiarColor(selectorColor.value);
   });
    guardar();

}
const botones = [
  document.getElementById('boton-cuadrado'),
  document.getElementById('boton-triangulo'),
  document.getElementById('boton-circulo'),
  document.getElementById('boton-estrella'),
  document.getElementById('boton-trazado'),
];

for (const boton of botones) {
  if (boton !== null) {
    boton.addEventListener('click', function () {
      estado.tipoFigura = boton.getAttribute('data-tipo');
      mostrarOpciones();
    });
  }
}

canvas.addEventListener('pointerdown', function (event) {
  if(!esEditor){
    return;
  }
  const posicionClick = clickFigura(event);
  if (estado.cuentagotas == true) {
    const figura = buscarFigura(posicionClick);

    if (figura != null) {
      cambiarColor(figura.color);
      estado.cuentagotas = false;
      botonCuentagotas.classList.remove('activa');
    }

    return;
  }
  if (estado.creando == true) {
    const x = posicionClick.x;
    const y = posicionClick.y;
    const tamano = 100;

    const figura = {
      tipo: estado.tipoFigura,
      x: x,
      y: y,
      color: document.getElementById('color').value,
      tieneRelleno: estado.relleno,
    };

    ponerNombre(figura);

    if (estado.tipoFigura == 'Trazado') {
      figura.posicionPuntos = [{ x: x, y: y }];
      figura.tieneRelleno = false;
      estado.figuraEnCreacion = figura;
    } else {
      cambiarTamano(figura, tamano);
      seleccionarSola(figura);
      estado.creando = false;
      formulario.innerHTML = '';
    }

  guardarHistorial('Crear ' + figura.nombre);
    figuras.push(figura);

    actualizarLista();
    dibujar();
    guardar();
    return;
  }
  const figura = buscarFigura(posicionClick);

  if (figura != null) {
    if (event.shiftKey) {
      marcarDesmarcar(figura);
      actualizarLista();
      dibujar();
      return;
    }

    if (estaSeleccionada(figura) == false) {
      seleccionarSola(figura);
    } else {
      estado.figuraSeleccionada = figura;
    }

    estado.figuraMoviendose = figura;
    estado.ultimoPunto = posicionClick;
    estado.yaRegistrado = false;
    actualizarLista();
    dibujar();
    return;
  }


  limpiarSeleccion();
  actualizarLista();
  dibujar();
});

canvas.addEventListener('pointermove', function (event) {
  if (!esEditor) {
    return;
  }
  const posicionClick = clickFigura(event);

  if (estado.figuraEnCreacion != null) {
    estado.figuraEnCreacion.posicionPuntos.push({
      x: posicionClick.x,
      y: posicionClick.y,
    });
    dibujar();
    return;
  }

  if (estado.figuraMoviendose == null) {
    return;
  }

  const figura = estado.figuraMoviendose;
  const movimientoX = posicionClick.x - estado.ultimoPunto.x;
  const movimientoY = posicionClick.y - estado.ultimoPunto.y;

  if (movimientoX === 0 && movimientoY === 0) {
    return;
  }

  if (estado.yaRegistrado === false) {
    let texto = 'Mover ' + figura.nombre;
    if (estado.figurasSeleccionadas.length > 1) {
      texto = 'Mover ' + estado.figurasSeleccionadas.length + ' figuras';
    }
    guardarHistorial(texto);
    estado.yaRegistrado = true;
  }

  for (const seleccionada of estado.figurasSeleccionadas) {
    moverFigura(seleccionada, movimientoX, movimientoY);
  }

  estado.ultimoPunto = posicionClick;
  dibujar();
});


window.addEventListener('pointerup', function () {
  if (estado.figuraEnCreacion != null) {
    estado.figuraEnCreacion = null;
    estado.creando = false;
    formulario.innerHTML = '';
    dibujar();
    guardar();
    return;
  }

  if (estado.figuraMoviendose != null) {
    if (estado.yaRegistrado === true) {
      guardar();
    }
    estado.figuraMoviendose = null;
    estado.ultimoPunto = null;
    estado.yaRegistrado = false;
  }
});

canvas.addEventListener('wheel', function (event) {
  if (!esEditor) {
    return;
  }
  if (estado.figuraSeleccionada == null) {
    return;
  }
  event.preventDefault();

  let tamano = 100;
  if (estado.figuraSeleccionada.tipo == 'Cuadrado') {
    tamano = estado.figuraSeleccionada.grandaria;
  } else if (estado.figuraSeleccionada.tipo == 'Circulo') {
    tamano = estado.figuraSeleccionada.radios * 2;
  } else if (estado.figuraSeleccionada.tipo == 'Triangulo') {
    tamano = estado.figuraSeleccionada.y2 - estado.figuraSeleccionada.y1;
  } else if (estado.figuraSeleccionada.tipo == 'Estrella') {
    tamano = estado.figuraSeleccionada.grandaria;
  }

  if (event.deltaY < 0) {
    tamano = tamano + 10;
  } else {
    tamano = tamano - 10;
  }

  if (tamano < 10) {
    tamano = 10;
  }
  guardarHistorial(
    'Redimensionar ' + estado.figuraSeleccionada.nombre,
  );
  cambiarTamano(estado.figuraSeleccionada, tamano);
  dibujar();
  guardar();
});

canvas.addEventListener('click', function (event) {
  if (esEditor) {
    return;
  }

  const posicionClick = clickFigura(event);
  seleccionarSola(buscarFigura(posicionClick));
  actualizarLista();
  dibujar();
});
export function pintarPaleta() {
  const paleta = document.getElementById('paleta-recientes');

  if (paleta == null) {
    return;
  }

  paleta.innerHTML = '';

  for (const color of estado.coloresRecientes) {
    const boton = document.createElement('button');

    boton.type = 'button';
    boton.className = 'color-reciente';
    boton.style.backgroundColor = color;

    boton.addEventListener('click', function () {
      aplicarColor(color);
    });

    paleta.appendChild(boton);
  }
}
function aplicarColor(color) {
  cambiarColor(color);

  if (estado.figurasSeleccionadas.length == 0) {
    return;
  }

  let texto = 'Color ' + estado.figurasSeleccionadas[0].nombre;
  if (estado.figurasSeleccionadas.length > 1) {
    texto = 'Color ' + estado.figurasSeleccionadas.length + ' figuras';
  }

  guardarHistorial(texto);

  for (const figura of estado.figurasSeleccionadas) {
    figura.color = color;
  }

  actualizarLista();
  dibujar();
  guardar();
}

function cambiarColor(color) {
  estado.color = color;

  const posicion = estado.coloresRecientes.indexOf(color);
  if (posicion != -1) {
    estado.coloresRecientes.splice(posicion, 1);
  }

  estado.coloresRecientes.unshift(color);
  if (estado.coloresRecientes.length > 10) {
    estado.coloresRecientes.pop();
  }

  const selectorColor = document.getElementById('color');
  if (selectorColor != null) {
    selectorColor.value = color;
  }

  pintarPaleta();
  guardar();
}

const botonCuentagotas = document.getElementById('boton-cuentagotas');

if (botonCuentagotas != null) {
  botonCuentagotas.addEventListener('click', function () {
    estado.cuentagotas = !estado.cuentagotas;
    estado.creando = false;
    formulario.innerHTML = '';
    botonCuentagotas.classList.toggle('activa', estado.cuentagotas);
  });
}