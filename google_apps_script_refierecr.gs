const SHEET_NAME = 'Bitacora';
const EMAIL_TO = 'lf5489@gmail.com';

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['timestamp','ebais','medico','diagnostico','cie10','ruta','decision','especialidad','nivel','urgencia','cumple_criterios','alertas','fuente']);
  }

  const payload = JSON.parse(e.postData.contents || '{}');
  const registros = payload.registros || [];
  registros.forEach(r => {
    sh.appendRow([
      r.timestamp || new Date().toISOString(),
      r.ebais || '',
      r.medico || '',
      r.diagnostico || '',
      Array.isArray(r.cie10) ? r.cie10.join('; ') : (r.cie10 || ''),
      r.ruta || '',
      r.decision || '',
      r.especialidad || '',
      r.nivel || '',
      r.urgencia ? 'Sí' : 'No',
      r.cumple_criterios ? 'Sí' : 'No',
      Array.isArray(r.alertas) ? r.alertas.join('; ') : (r.alertas || ''),
      r.fuente || ''
    ]);
  });

  const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  MailApp.sendEmail({
    to: EMAIL_TO,
    subject: 'RefiereCR - registros recibidos ' + today,
    body: 'Se recibieron ' + registros.length + ' registros nuevos en la bitácora RefiereCR.\n\nRevise el Google Sheet vinculado para dashboard y análisis.'
  });

  return ContentService
    .createTextOutput(JSON.stringify({ok:true, inserted:registros.length}))
    .setMimeType(ContentService.MimeType.JSON);
}
