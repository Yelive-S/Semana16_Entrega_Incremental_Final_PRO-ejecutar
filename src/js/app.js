import '../css/styles.css';

import { actualizarDashboard } from './dashboard.js';
import { inicializarEntregaFinal } from './entregaFinal.js';
import { cargarPreguntasDefensa } from './exposicion.js';
import { actualizarResumenInforme, inicializarGeneradorPdf } from './informePdf.js';
import { cargarMejoras, inicializarMejoras } from './mejoras.js';
import { cargarVisitantes, inicializarFormularioVisitantes } from './visitantes.js';

async function iniciarAplicacion() {
  inicializarFormularioVisitantes();
  inicializarMejoras();
  inicializarGeneradorPdf();

  await cargarVisitantes();
  await cargarMejoras();
  await inicializarEntregaFinal();
  await cargarPreguntasDefensa();
  await actualizarDashboard();
  await actualizarResumenInforme();

  console.info('Proyecto Semana 16 listo. Revisa TODO ESTUDIANTE en el codigo y completa documentos en /docs.');
}

iniciarAplicacion().catch((error) => {
  console.error('Error iniciando la aplicacion:', error);
});
