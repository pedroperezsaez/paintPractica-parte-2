import { canvas, ctx, figuras, estado, esEditor } from './variables.js';
import { guardar } from './local.js';
export function clickFigura(event) {
  const escalaX = canvas.width / canvas.clientWidth;
  const escalaY = canvas.height / canvas.clientHeight;

  const punto = {
    x: event.offsetX * escalaX,
    y: event.offsetY * escalaY
  };

  return punto;
}

export function ponerNombre(figura) {
  figura.nombre = figura.tipo + ' ' + (figuras.length + 1);
}
export function estaSeleccionada(figura){
return estado.figurasSeleccionadas.includes(figura)}

export function seleccionarSola(figura){
estado.figurasSeleccionadas.length = 0;
if (figura != null){
estado.figurasSeleccionadas.push(figura)
}
estado.figuraSeleccionada = figura;

}

export function marcarDesmarcar(figura) {
  const posicion = estado.figurasSeleccionadas.indexOf(figura);

  if (posicion == -1) {
    estado.figurasSeleccionadas.push(figura);
    estado.figuraSeleccionada = figura;
  } else {
    estado.figurasSeleccionadas.splice(posicion, 1);

    if (estado.figurasSeleccionadas.length == 0) {
      estado.figuraSeleccionada = null;
    } else {
      estado.figuraSeleccionada =
        estado.figurasSeleccionadas[estado.figurasSeleccionadas.length - 1];
    }
  }
}

export function limpiarSeleccion(){
estado.figurasSeleccionadas.length = 0
estado.figuraSeleccionada = null}
export function moverFigura(figura, movimientoX, movimientoY) {
  figura.x = figura.x + movimientoX;
  figura.y = figura.y + movimientoY;

  if (figura.tipo == 'Triangulo') {
    const tamano = figura.y2 - figura.y1;
    cambiarTamano(figura, tamano);
  }

  if (figura.tipo == 'Trazado') {
    for (const punto of figura.posicionPuntos) {
      punto.x = punto.x + movimientoX;
      punto.y = punto.y + movimientoY;
    }
  }
}

export function cambiarTamano(figura, tamano) {
  if (figura.tipo == 'Cuadrado') {
    figura.grandaria = tamano;
  } else if (figura.tipo == 'Circulo') {
    figura.radios = tamano / 2;
  } else if (figura.tipo == 'Triangulo') {
    figura.x1 = figura.x;
    figura.y1 = figura.y - tamano / 2;
    figura.x2 = figura.x + tamano / 2;
    figura.y2 = figura.y + tamano / 2;
    figura.x3 = figura.x - tamano / 2;
    figura.y3 = figura.y + tamano / 2;
  } else if (figura.tipo == 'Estrella') {
    figura.grandaria = tamano;
  }
}

export function crearContorno(figura) {
  const contorno = new Path2D();

  if (figura.tipo == 'Cuadrado') {
    contorno.rect(
      figura.x - figura.grandaria / 2,
      figura.y - figura.grandaria / 2,
      figura.grandaria,
      figura.grandaria,
    );
  } else if (figura.tipo == 'Circulo') {
    contorno.arc(figura.x, figura.y, figura.radios, 0, 2 * Math.PI);
  } else if (figura.tipo == 'Triangulo') {
    contorno.moveTo(figura.x1, figura.y1);
    contorno.lineTo(figura.x2, figura.y2);
    contorno.lineTo(figura.x3, figura.y3);
    contorno.closePath();
  } else if (figura.tipo == 'Estrella') {
    const radio = figura.grandaria / 2;
    const radioInterior = radio / 2;

    for (let i = 0; i < 14; i++) {
      const angulo = (Math.PI / 7) * i - Math.PI / 2;

      let distancia;
      if (i % 2 == 0) {
        distancia = radio;
      } else {
        distancia = radioInterior;
      }

      const xPunto = figura.x + Math.cos(angulo) * distancia;
      const yPunto = figura.y + Math.sin(angulo) * distancia;

      if (i === 0) {
        contorno.moveTo(xPunto, yPunto);
      } else {
        contorno.lineTo(xPunto, yPunto);
      }
    }
    contorno.closePath();
  } else if (figura.tipo == 'Trazado') {
    for (let i = 0; i < figura.posicionPuntos.length; i++) {
      const punto = figura.posicionPuntos[i];

      if (i === 0) {
        contorno.moveTo(punto.x, punto.y);
      } else {
        contorno.lineTo(punto.x, punto.y);
      }
    }
  }

  return contorno;
}

export function dibujar() {
  dibujarLista(figuras, ctx);
}

let figuraArrastradaPanel = null;
export function actualizarLista() {
  const lista = document.getElementById('lista-figuras');
  lista.innerHTML = '';

  for (let i = 0; i < figuras.length; i++) {
    const elemento = document.createElement('li');

   const miniatura = crearMiniatura(figuras[i]);
   elemento.appendChild(miniatura);

   const texto = document.createElement('span');
   texto.textContent = i + 1 + '. ' + figuras[i].nombre;
   elemento.appendChild(texto);

    if (estaSeleccionada(figuras[i])) {
      elemento.style.fontWeight = 'bold';
    }

    elemento.addEventListener('click', function () {
      seleccionarSola(figuras[i]);
      actualizarLista();
      dibujar();
    });

    if (esEditor) {
      elemento.draggable = true;

      elemento.addEventListener('dragstart', function (event) {
       figuraArrastradaPanel = i;
        event.dataTransfer.setData('text/plain', i);
      });

      elemento.addEventListener('dragover', function (event) {
        event.preventDefault();
      });

      elemento.addEventListener('drop', function (event) {
        event.preventDefault();

        if (figuraArrastradaPanel == null) {
          return;
        }

        const figura = figuras[figuraArrastradaPanel];
        figuras.splice(figuraArrastradaPanel, 1);
        figuras.splice(i, 0, figura);

        figuraArrastradaPanel = null;

        actualizarLista();
        guardar();
        dibujar();
      });

      elemento.addEventListener('dragend', function () {
        figuraArrastradaPanel = null;
      });
    }

    lista.appendChild(elemento);
  }
}




export function dibujarLista(lista, ctx) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const figura of lista) {
    const contorno = crearContorno(figura);

    ctx.fillStyle = figura.color;
    ctx.strokeStyle = figura.color;

    if (figura.tieneRelleno) {
      ctx.fill(contorno);
    } else {
      ctx.stroke(contorno);
    }

    if (estaSeleccionada(figura)) {
      ctx.strokeStyle = 'blue';
      ctx.lineWidth = 3;
      ctx.stroke(contorno);
      ctx.lineWidth = 1;
    }
  }
}
export function seleccionarVarias(lista) {
  estado.figurasSeleccionadas.length = 0;

  for (const figura of lista) {
    estado.figurasSeleccionadas.push(figura);
  }

  if (lista.length > 0) {
    estado.figuraSeleccionada = lista[lista.length - 1];
  } else {
    estado.figuraSeleccionada = null;
  }
}
function crearMiniatura(figura) {
  const miniatura = document.createElement('canvas');
  miniatura.width = 40;
  miniatura.height = 40;
  miniatura.className = 'miniatura-figura';

  const contexto = miniatura.getContext('2d');
  const tamano =
    figura.grandaria || figura.radios * 2 || figura.y2 - figura.y1 || 100;
  const escala = 32 / tamano;

  contexto.translate(20, 20);
  contexto.scale(escala, escala);
  contexto.translate(-figura.x, -figura.y);

  const contorno = crearContorno(figura);
  contexto.strokeStyle = figura.color;
  contexto.fillStyle = figura.color;
  contexto.lineWidth = 2 / escala;

  if (figura.tieneRelleno) {
    contexto.fill(contorno);
  } else {
    contexto.stroke(contorno);
  }

  return miniatura;
}