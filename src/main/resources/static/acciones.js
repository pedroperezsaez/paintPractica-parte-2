import { figuras, formulario, estado, idCanvas, viendoVersion, esEditor } from './variables.js';
import {
  dibujar,
  actualizarLista,
  cambiarTamano,
  estaSeleccionada,
  limpiarSeleccion,
  moverFigura,
} from './figuras.js';
import { guardar, cargar } from './local.js';
import { guardarHistorial } from './historial.js';
import { pintarPaleta } from './dibujo.js';


const datosFiguras = document.getElementById('datosFiguras');

let cargadoLocal = false;

if (viendoVersion == false) {
  cargadoLocal = cargar();
}

if (cargadoLocal == false) {
  const textoFiguras = datosFiguras.textContent.trim();

  if (textoFiguras !== '') {
    const figurasGuardadas = JSON.parse(textoFiguras);

    for (const figura of figurasGuardadas) {
      figuras.push(figura);
    }
  }
}
for(const figura of figuras){
if(estado.coloresRecientes.indexOf(figura.color)== -1){
estado.coloresRecientes.push(figura.color)}
if(estado.coloresRecientes.length == 10){
break;}}
pintarPaleta()
actualizarLista();
dibujar();
//pintarHistorial();
const formEliminar = document.getElementById('form-eliminar');

if (formEliminar !== null) {
  formEliminar.addEventListener('submit', function () {
    localStorage.removeItem('paint-' + idCanvas);
  });
}
const formRecuperar = document.getElementById('form-recuperar');

if (formRecuperar !== null) {
  formRecuperar.addEventListener('submit', function () {
    localStorage.removeItem('paint-' + idCanvas);
  });
}
function borrarSeleccion() {
  if (estado.figurasSeleccionadas.length == 0) {
    return;
  }

  let texto = 'Borrar ' + estado.figurasSeleccionadas[0].nombre;
  if (estado.figurasSeleccionadas.length > 1) {
    texto = 'Borrar ' + estado.figurasSeleccionadas.length + ' figuras';
  }
  guardarHistorial(texto);

  for (let i = figuras.length - 1; i >= 0; i--) {
    if (estaSeleccionada(figuras[i])) {
      figuras.splice(i, 1);
    }
  }

  limpiarSeleccion();
  estado.figuraMoviendose = null;
  actualizarLista();
  guardar();
  dibujar();
}

const botonBorrarFigura = document.getElementById('boton-borrar-figura');

if (botonBorrarFigura != null) {
  botonBorrarFigura.addEventListener('click', borrarSeleccion);
}

const botonBorrarTodo = document.getElementById('boton-borrar-todo');

if (botonBorrarTodo != null) {
  botonBorrarTodo.addEventListener('click', function () {
    guardarHistorial('Borrar todo');
    figuras.length = 0;
    limpiarSeleccion()
    estado.figuraMoviendose = null;
    actualizarLista();
    guardar();
    dibujar();
  });
}

const botonEditarFigura = document.getElementById('boton-editar-figura');
const formularioEditar = document.getElementById('form-editar');

if (botonEditarFigura != null) {
  botonEditarFigura.addEventListener('click', function () {

      if (formularioEditar.innerHTML != '') {
        formularioEditar.innerHTML = '';
        return;
      }
    if (estado.figurasSeleccionadas.length == 0) {
      return;
    }

    estado.creando = false;
    formulario.innerHTML = '';

    if (estado.figurasSeleccionadas.length > 1) {
      const seleccionadas = estado.figurasSeleccionadas.slice();

      formularioEditar.innerHTML = `
        <p>${seleccionadas.length} figuras seleccionadas</p>

      <div class="mb-3">
        <label for="color-editar" class="form-label">Color</label>
        <input type="color" class="form-control" id="color-editar">
      </div>
            <option value="red">Rojo</option>
            <option value="lime">Verde</option>
            <option value="yellow">Amarillo</option>
            <option value="dodgerblue">Azul</option>
          </select>
        </div>

        <button type="button" id="boton-aplicar" class="btn btn-primary w-100">
          Aplicar
        </button>
      `;

      document.getElementById('color-editar').value = seleccionadas[0].color;

      const botonAplicar = document.getElementById('boton-aplicar');
      botonAplicar.addEventListener('click', function () {
        const color = document.getElementById('color-editar').value;

        guardarHistorial('Color ' + seleccionadas.length + ' figuras');

        for (const figura of seleccionadas) {
          figura.color = color;
        }

       guardar();
       formularioEditar.innerHTML = '';
       actualizarLista();
       dibujar();
      });

      return;
    }
 let tamanoActual = 100;
    if (estado.figuraSeleccionada.tipo == 'Cuadrado') {
      tamanoActual = estado.figuraSeleccionada.grandaria;
    } else if (estado.figuraSeleccionada.tipo == 'Circulo') {
      tamanoActual = estado.figuraSeleccionada.radios * 2;
    } else if (estado.figuraSeleccionada.tipo == 'Triangulo') {
      tamanoActual =
        estado.figuraSeleccionada.y2 - estado.figuraSeleccionada.y1;
    } else if (estado.figuraSeleccionada.tipo == 'Estrella') {
      tamanoActual = estado.figuraSeleccionada.grandaria;
    }
     formularioEditar.innerHTML = `
          <div class="mb-3">
            <label for="tamano-editar" class="form-label">Tamaño</label>
            <input type="number" class="form-control"
                   id="tamano-editar" value="${tamanoActual}">
          </div>

          <div class="mb-3">
            <label for="x-editar" class="form-label">X</label>
            <input type="number" class="form-control"
                   id="x-editar" value="${estado.figuraSeleccionada.x}">
          </div>

          <div class="mb-3">
            <label for="y-editar" class="form-label">Y</label>
            <input type="number" class="form-control"
                   id="y-editar" value="${estado.figuraSeleccionada.y}">
          </div>

          <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" id="relleno-editar">
            <label class="form-check-label" for="relleno-editar">Con relleno</label>
          </div>

                  <div class="mb-3">
                    <label for="color-editar" class="form-label">Color</label>
                    <input type="color" class="form-control" id="color-editar">
                  </div>

          <button type="button" id="boton-aplicar" class="btn btn-primary w-100">
            Aplicar
          </button>
        `;

        document.getElementById('relleno-editar').checked =
          estado.figuraSeleccionada.tieneRelleno;
        document.getElementById('color-editar').value =
          estado.figuraSeleccionada.color;

        const botonAplicar = document.getElementById('boton-aplicar');
        botonAplicar.addEventListener('click', function () {
          const tamano =
            Number(document.getElementById('tamano-editar').value) || 100;
          const x = Number(document.getElementById('x-editar').value);
          const y = Number(document.getElementById('y-editar').value);
          const conRelleno = document.getElementById('relleno-editar').checked;
          const color = document.getElementById('color-editar').value;

          guardarHistorial('Editar ' + estado.figuraSeleccionada.nombre);

          const movimientoX = x - estado.figuraSeleccionada.x;
          const movimientoY = y - estado.figuraSeleccionada.y;

          estado.figuraSeleccionada.x = x;
          estado.figuraSeleccionada.y = y;

          if (estado.figuraSeleccionada.tipo == 'Trazado') {
            for (const punto of estado.figuraSeleccionada.posicionPuntos) {
              punto.x = punto.x + movimientoX;
              punto.y = punto.y + movimientoY;
            }
          }

          cambiarTamano(estado.figuraSeleccionada, tamano);
          estado.figuraSeleccionada.tieneRelleno = conRelleno;
          estado.figuraSeleccionada.color = color;
          guardar();
          formularioEditar.innerHTML = '';
          dibujar();
        });
      });
    }


const botonGuardar = document.getElementById('form-guardar');

if (botonGuardar !== null) {
  botonGuardar.addEventListener('submit', function () {
    const datosCanvas = document.getElementById('canvas-datos');
    const canvasId = datosCanvas.getAttribute('data-id');

    for (const figura of figuras) {
      figura.canvasId = Number(canvasId);
    }

    document.getElementById('figurasGuardar').value = JSON.stringify(figuras);
    document.getElementById('numObjetos').value = figuras.length;
  });
}

const botonMisCanvas = document.getElementById('boton-mis-canvas');
const botonOtrosCanvas = document.getElementById('boton-otros-canvas');

if (botonMisCanvas !== null && botonOtrosCanvas !== null) {
  botonMisCanvas.addEventListener('click', function () {
    document.getElementById('lista-mis-canvas').style.display = 'block';
    document.getElementById('lista-otros-canvas').style.display = 'none';
    botonMisCanvas.classList.add('activa');
    botonOtrosCanvas.classList.remove('activa');
  });

  botonOtrosCanvas.addEventListener('click', function () {
    document.getElementById('lista-otros-canvas').style.display = 'block';
    document.getElementById('lista-mis-canvas').style.display = 'none';
    botonOtrosCanvas.classList.add('activa');
    botonMisCanvas.classList.remove('activa');
  });
}

const enlacesCanvas = document.querySelectorAll(
  '#lista-mis-canvas span.nombre-canvas',
);
let contador = 1;

for (const nombre of enlacesCanvas) {
  if (nombre.textContent.trim() === 'Nuevo canvas') {
    nombre.textContent = 'Canvas ' + contador;
    contador++;
  }
}
function copiarSeleccion() {
  if (estado.figurasSeleccionadas.length == 0) {
    return false;
  }

  estado.portapapeles.length = 0;

  for (const figura of estado.figurasSeleccionadas) {
    estado.portapapeles.push(JSON.parse(JSON.stringify(figura)));
  }

  return true;
}

function pegarSeleccion() {
  if (estado.portapapeles.length == 0) {
    return false;
  }

  guardarHistorial('Pegar figuras');

  for (const original of estado.portapapeles) {
    const copia = JSON.parse(JSON.stringify(original));

    moverFigura(original, 20, 20);
    moverFigura(copia, 20, 20);

    figuras.push(copia);
  }

  limpiarSeleccion();
  actualizarLista();
  guardar();
  dibujar();

  return true;
}

function recortarSeleccion() {
  if (copiarSeleccion() == false) {
    return false;
  }

  guardarHistorial('Recortar figuras');

  for (let i = figuras.length - 1; i >= 0; i--) {
    if (estaSeleccionada(figuras[i])) {
      figuras.splice(i, 1);
    }
  }

  limpiarSeleccion();
  estado.figuraMoviendose = null;
  actualizarLista();
  guardar();
  dibujar();

  return true;
}

window.addEventListener('keydown', function (event) {
  if (esEditor == false) {
    return;
  }
  if (event.ctrlKey == false) {
    return;
  }

  const tecla = event.key.toLowerCase();

  if (tecla == 'c') {
    if (copiarSeleccion()) {
      event.preventDefault();
    }
  } else if (tecla == 'x') {
    if (recortarSeleccion()) {
      event.preventDefault();
    }
  } else if (tecla == 'v') {
    if (pegarSeleccion()) {
      event.preventDefault();
    }
  } else if (tecla == 'd') {
    if (estado.figurasSeleccionadas.length > 0) {
      copiarSeleccion();
      pegarSeleccion();
      event.preventDefault();
    }
  }

});


function exportarJSON() {
  const blob = new Blob([JSON.stringify(figuras)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = 'dibujo.json';
  enlace.click();

}
  document.getElementById('boton-exportar-json').addEventListener('click', exportarJSON);

document.getElementById('archivo-json').addEventListener('change', async function () {
    const archivo = document.getElementById('archivo-json').files[0];
    const lista = JSON.parse(await archivo.text());

    figuras.length = 0;

 for (const figura of lista) {
     figuras.push(figura);
   }

    limpiarSeleccion();
    actualizarLista();
    dibujar();
    guardar();
});

const botonAyuda = document.getElementById('boton-ayuda');
const panelAyuda = document.getElementById('ayuda-panel');

if (botonAyuda != null && panelAyuda != null) {
  botonAyuda.addEventListener('click', function () {
    panelAyuda.classList.toggle('oculto');
  });
}

function esCampoTexto(elemento) {
  if (elemento == null) {
    return false;
  }

  const etiqueta = elemento.tagName;
  if (etiqueta === 'INPUT' || etiqueta === 'TEXTAREA' || etiqueta === 'SELECT') {
    return true;
  }

  return elemento.isContentEditable === true;
}

window.addEventListener('keydown', function (evento) {
  if (esEditor == false) {
    return;
  }

  if (esCampoTexto(evento.target)) {
    return;
  }

  if (evento.key === '?' || evento.key === "'") {
    if (panelAyuda != null) {
      panelAyuda.classList.toggle('oculto');
      evento.preventDefault();
    }
    return;
  }

  if (evento.key === 'Delete') {
    if (estado.figurasSeleccionadas.length > 0) {
      borrarSeleccion();
      evento.preventDefault();
    }
    return;
  }

  let movimientoX = 0;
  let movimientoY = 0;

  if (evento.key === 'ArrowLeft') {
    movimientoX = -1;
  } else if (evento.key === 'ArrowRight') {
    movimientoX = 1;
  } else if (evento.key === 'ArrowUp') {
    movimientoY = -1;
  } else if (evento.key === 'ArrowDown') {
    movimientoY = 1;
  } else {
    return;
  }

  if (estado.figurasSeleccionadas.length === 0) {
    return;
  }

  const paso = evento.shiftKey ? 10 : 1;
  movimientoX = movimientoX * paso;
  movimientoY = movimientoY * paso;

  let texto = 'Mover ' + estado.figurasSeleccionadas[0].nombre;
  if (estado.figurasSeleccionadas.length > 1) {
    texto = 'Mover ' + estado.figurasSeleccionadas.length + ' figuras';
  }
  guardarHistorial(texto);

  for (const figura of estado.figurasSeleccionadas) {
    moverFigura(figura, movimientoX, movimientoY);
  }

  actualizarLista();
  dibujar();
  guardar();
  evento.preventDefault();
});