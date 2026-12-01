import { figuras, idCanvas, viendoVersion } from './variables.js';

export function guardarEnServidor() {
  if (idCanvas === "0" || viendoVersion) {
    return;
  }

  const datos = new FormData();
  datos.append("figuras", JSON.stringify(figuras));
  fetch('/paint/' + idCanvas + '/autoguardar', {
    method: 'POST',
    body: datos
  });
}
setInterval(guardarEnServidor, 60000);