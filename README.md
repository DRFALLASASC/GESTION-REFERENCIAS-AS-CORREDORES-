# RefiereCR v4 institucional real

Sistema de apoyo a la referencia – Área de Salud Corredores.

## Incluye
- Base clínica combinada: 145 criterios.
- Motor avanzado por reglas.
- Alertas inteligentes.
- Generador EDUS.
- Bitácora local.
- Dashboard local.
- Exportación CSV.
- Conector opcional a Google Sheets + correo a lf5489@gmail.com mediante Apps Script.

## Archivos principales
- `index.html`
- `styles.css`
- `app.js`
- `criteria-engine.js`
- `criteria-data.js`
- `base_clinica_refierecr_v4.json`
- `google_apps_script_refierecr.gs`
- `plantilla_bitacora_refierecr_v4.csv`
- `plantilla_dashboard_refierecr_v4.xlsx`

## Envío automatizado a correo / Google Sheet
GitHub Pages es estático y no puede enviar correos directamente. Para automatizar:
1. Cree un Google Sheet privado en la cuenta institucional o personal autorizada.
2. Abra Extensiones > Apps Script.
3. Pegue el contenido de `google_apps_script_refierecr.gs`.
4. Implemente como Web App.
5. Copie la URL `/exec`.
6. Péguela en la pestaña Config de RefiereCR.

## Advertencia
Herramienta de apoyo clínico. No sustituye criterio profesional ni normativa vigente.
