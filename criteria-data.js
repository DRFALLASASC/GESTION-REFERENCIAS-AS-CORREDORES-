window.CRITERIA_DATA = [
  {
    "id": "cardio-disnea-edema-probnp-hcn",
    "especialidad": "Cardiología",
    "condicion": "Disnea y edemas con sospecha de insuficiencia cardíaca",
    "grupo_etario": "grupo: Adultos",
    "prioridad": "Según cuadro clínico",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Paciente con disnea y sospecha de insuficiencia cardíaca crónica: solicitar NT-proBNP y considerar ecocardiograma si es mayor de 125 pg/ml.\nPaciente con disnea y sospecha de insuficiencia cardíaca aguda: solicitar NT-proBNP y considerar ecocardiograma si es mayor de 300 pg/ml.\nDebe reunir clínica, signos y NT-proBNP elevado para este criterio específico.",
    "signos_alarma_urgencias": "Sospecha de insuficiencia cardíaca aguda descompensada según criterio clínico.",
    "examenes_laboratorio": "NT-proBNP",
    "gabinete_requerido": "Ecocardiograma transtorácico cuando cumpla criterio de NT-proBNP",
    "requisitos_expediente": "Historia clínica completa\nExamen físico completo\nElectrocardiograma en físico\nMotivo clínico de la referencia",
    "manejo_previo": "Documentar manejo instaurado y respuesta clínica.",
    "pasos_previos": "Descartar otras causas de disnea si no cumple criterio clínico/NT-proBNP.\nAdjuntar electrocardiograma físico.",
    "no_corresponde_o_destino_alterno": "Continuar estudio de otras causas de disnea según clínica.",
    "observaciones": "Criterio específico de valoración de disnea y edemas en protocolo de cardiología HCN.",
    "alertas": [],
    "fuente": [
      "Criterio específico de valoración de disnea y edemas en protocolo de cardiología HCN.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cardio_ref_general_adultos",
    "especialidad": "Cardiología",
    "condicion": "Referencia general a cardiología de adultos",
    "grupo_etario": "Adultos",
    "prioridad": "Según criterio clínico",
    "cie10_sugeridos": [
      "R07.4",
      "R55"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Patología cardiovascular no resoluble en primer nivel; la referencia debe definir si solicita ecocardiograma, Holter, prueba de esfuerzo, MAPA o valoración en consulta externa.",
    "signos_alarma_urgencias": "Dolor torácico agudo; disnea severa; síncope; inestabilidad hemodinámica.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Electrocardiograma para valoración en consulta externa.",
    "requisitos_expediente": "Datos personales; centro y médico que refiere; centro/servicio destino; problemas del paciente; subjetivo, objetivo y análisis; tratamientos y manejo; diagnóstico de envío.",
    "manejo_previo": "",
    "pasos_previos": "Cada estudio requiere referencia independiente; adjuntar electrocardiograma físico.",
    "no_corresponde_o_destino_alterno": "Urgencias si es cuadro agudo o inestable.",
    "observaciones": "El médico que envía el estudio debe poder interpretar el resultado y dar manejo inicial.",
    "alertas": [],
    "fuente": [
      "Protocolo Cardiología HCN",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cardio-consulta-valoracion-general-hcn-2021",
    "especialidad": "Cardiología",
    "condicion": "Valoración por cardiología de adultos",
    "grupo_etario": "grupo: Adultos",
    "prioridad": "Según tamizaje por cardiología",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuando el caso requiera valoración por cardiología de adultos según cuadro clínico y hallazgos.\nLa referencia debe permitir priorización por el cardiólogo.",
    "signos_alarma_urgencias": "Los cuadros agudos descompensados deben seguir la ruta de urgencias según criterio clínico.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Electrocardiograma en físico obligatorio",
    "requisitos_expediente": "Datos personales del paciente\nCentro que refiere y médico que refiere\nHistoria clínica completa\nExamen físico\nSubjetivo\nObjetivo\nAnálisis: indicar por qué requiere la valoración\nTratamientos y manejo del paciente\nDiagnóstico de envío",
    "manejo_previo": "Debe documentarse el manejo y tratamiento brindado previamente.",
    "pasos_previos": "Adjuntar electrocardiograma físico.\nRedactar referencia completa con historia, examen físico y análisis clínico.",
    "no_corresponde_o_destino_alterno": "Definir según patología y nivel de complejidad; los cuadros agudos deben canalizarse por urgencias.",
    "observaciones": "Requisitos de referencia a cardiología de adultos y procedimientos. Fuente: Protocolo Cardiología HCN y addendum 2021.",
    "alertas": [],
    "fuente": [
      "Requisitos de referencia a cardiología de adultos y procedimientos. Fuente: Protocolo Cardiología HCN y addendum 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "bariatrica_niveles_atencion",
    "especialidad": "Cirugía Bariátrica",
    "condicion": "Acciones según nivel de atención",
    "grupo_etario": "Persona candidata",
    "prioridad": "Ruta de red",
    "cie10_sugeridos": [
      "E66"
    ],
    "nivel_referencia_sugerido": "Medicina Familiar / II nivel según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Primer nivel identifica obesidad mórbida y obesidad grado II con comorbilidades, promueve estilo de vida saludable, identifica y trata comorbilidades y refiere al II nivel. Segundo nivel valora con cirugía general, refiere a disciplinas según necesidad y remite al III nivel a IMC >50 kg/m² o casos complejos. Tercer nivel resuelve casos referidos del segundo nivel y atracción directa según red.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Resumen de comorbilidades y acciones previas por nivel.",
    "manejo_previo": "",
    "pasos_previos": "Cumplir criterios de tabla institucional según capacidad instalada.",
    "no_corresponde_o_destino_alterno": "II nivel para bajo o moderado riesgo; III nivel para IMC >50 o alta complejidad.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Manual de cirugía bariátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "bariatrica_candidatura",
    "especialidad": "Cirugía Bariátrica",
    "condicion": "Criterios de candidatura a cirugía bariátrica",
    "grupo_etario": "18 a 65 años en III nivel, con casos seleccionados mayores de 65 años",
    "prioridad": "Ingreso al proceso multidisciplinario",
    "cie10_sugeridos": [
      "E66"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Obesidad >5 años; pérdida de peso total del 10% en no más de 1 año tras incorporación al proceso; tratamiento nutricional; actividad física; comorbilidades compensadas; IMC ≥40 sin comorbilidades de riesgo excesivo, o IMC ≥35 con una o más comorbilidades graves relacionadas con obesidad.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Evolución de la obesidad; IMC; comorbilidades; educación y consentimiento; compensación de patologías médicas.",
    "manejo_previo": "",
    "pasos_previos": "Confirmar ausencia de contraindicación anestésica; ausencia de contraindicaciones psicológicas/psiquiátricas; decisión voluntaria e informada.",
    "no_corresponde_o_destino_alterno": "Continuar manejo integral de obesidad y comorbilidades.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Manual de cirugía bariátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "bariatrica_educacion_preoperatoria",
    "especialidad": "Cirugía Bariátrica",
    "condicion": "Educación preoperatoria y preparación conductual",
    "grupo_etario": "Candidatos al proceso",
    "prioridad": "Obligatoria dentro del proceso",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "La persona debe conocer beneficios, riesgos tempranos y tardíos, y requerimientos postquirúrgicos; debe existir charla psicoeducativa multidisciplinaria prequirúrgica.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Consentimiento informado; educación brindada; comprensión demostrada del procedimiento.",
    "manejo_previo": "",
    "pasos_previos": "Confirmar ajustes conductuales significativos y adherencia esperada a régimen nutricional y de ejercicios.",
    "no_corresponde_o_destino_alterno": "Continuar educación y abordaje multidisciplinario antes de definir cirugía.",
    "observaciones": "Riesgos tempranos: tromboembolismo, insuficiencia respiratoria, hemorragia, peritonitis, infección de herida. Riesgos tardíos: obstrucción, ulceración marginal, hipoglicemia, falla en mantener pérdida de peso.",
    "alertas": [],
    "fuente": [
      "Manual de cirugía bariátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "bariatrica_valoracion_psico_psiquia",
    "especialidad": "Cirugía Bariátrica",
    "condicion": "Evaluación psicológica y psiquiátrica preoperatoria",
    "grupo_etario": "Candidatos al proceso",
    "prioridad": "Valoración obligatoria",
    "cie10_sugeridos": [
      "F29"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Valorar capacidad de decisión, condiciones cognitivas y conductuales, decisión informada, psicopatología, trastornos por uso de sustancias y expectativas realistas.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia de intentos suicidas; trastornos afectivos/ansiosos; trastorno por atracón u otros; comprensión del procedimiento; expectativas.",
    "manejo_previo": "",
    "pasos_previos": "Descartar farmacodependencia activa y psicosis activa; valorar contraindicaciones absolutas y relativas.",
    "no_corresponde_o_destino_alterno": "Seguimiento por Psicología/Psiquiatría antes de retomar candidatura.",
    "observaciones": "Contraindicaciones absolutas: farmacodependencia activa, psicosis activa, retraso mental moderado/severo sin condiciones legales aplicables.",
    "alertas": [],
    "fuente": [
      "Manual de cirugía bariátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "bariatrica_sesion_seguimiento",
    "especialidad": "Cirugía Bariátrica",
    "condicion": "Sesión bariátrica y seguimiento",
    "grupo_etario": "Candidatos al proceso",
    "prioridad": "Seguimiento especializado",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Casos de alto riesgo o circunstancias especiales se discuten en sesión bariátrica; si no es candidato se da alta y se refiere según necesidades definidas; si es candidato ingresa a lista de espera y recibe acompañamiento técnico.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Clasificación de riesgo; criterio escrito por consenso; evolución del abordaje técnico.",
    "manejo_previo": "",
    "pasos_previos": "El anestesiólogo debe participar en sesión de personas de alto riesgo; el cirujano programa citas periódicas de control y seguimiento.",
    "no_corresponde_o_destino_alterno": "Alta y referencia a las instancias técnicas respectivas si no es candidato.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Manual de cirugía bariátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_absceso_perianal",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Absceso perianal",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Referir a Cirugía si persiste después del año de edad.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Tiempo de evolución y persistencia después del año.",
    "manejo_previo": "",
    "pasos_previos": "Antes del año de edad corresponde manejo por Pediatría.",
    "no_corresponde_o_destino_alterno": "Pediatría antes del año de edad.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_apendices_preauriculares",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Apéndices preauriculares",
    "grupo_etario": "Niños mayores de 1 año",
    "prioridad": "Consulta externa",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Niños mayores al año de edad si los padres o el mismo niño desean la resección por cuestiones estéticas.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Deseo de resección por parte de padres o paciente.",
    "manejo_previo": "",
    "pasos_previos": "Valorar si el motivo es estético.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_criptorquidea",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Criptorquidia uni o bilateral",
    "grupo_etario": "Lactantes y niños",
    "prioridad": "Consulta externa",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      }
    ],
    "criterios_referencia": "Criptorquidia uni o bilateral a los 6 meses de edad; criptorquidia asociada a hernia inguinal al diagnóstico.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Examen testicular completo.",
    "manejo_previo": "",
    "pasos_previos": "Diferenciar de testículo retráctil.",
    "no_corresponde_o_destino_alterno": "Testículos retráctiles a consulta externa solo en caso de dolor, hipotrofia o dificultad al descenso en exploración física.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_fimosis",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Fimosis",
    "grupo_etario": "Niños",
    "prioridad": "Consulta externa",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Después de los 3 años de edad.",
    "signos_alarma_urgencias": "Parafimosis.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Edad y evolución clínica.",
    "manejo_previo": "",
    "pasos_previos": "Valorar persistencia y síntomas.",
    "no_corresponde_o_destino_alterno": "Urgencias si parafimosis.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_fusion_labios_menores",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Fusión de labios menores en niñas prepúberes",
    "grupo_etario": "Niñas prepúberes",
    "prioridad": "A cupo / no referir según síntomas",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Persistencia de fusión de labios menores a pesar del tratamiento en pacientes sintomáticas.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Definir si la usuaria es sintomática o asintomática.",
    "manejo_previo": "",
    "pasos_previos": "Asintomáticas: no dar tratamiento ni enviar a cirugía. Sintomáticas: crema de estrógenos conjugados 0,625 bid por 14 días seguida de masaje con vaselina bid hasta separación, o masaje con betametasona 0,05% tid por un mes.",
    "no_corresponde_o_destino_alterno": "No referir usuarias asintomáticas.",
    "observaciones": "Condición transitoria, más frecuente entre 1 y 2 años; la mayoría resuelve espontáneamente con la pubertad.",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_fistula_preauricular",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Fístulas preauriculares",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Consulta externa",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Deben referirse posterior al primer evento infeccioso.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Documentar primer evento infeccioso y manejo recibido.",
    "manejo_previo": "",
    "pasos_previos": "Tratar infección con antibiótico y antiinflamatorio cuando esté sobreinfectada.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_hernia_umbilical",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Hernia umbilical",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Consulta externa",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Después de los 5 años de edad.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Tipo de hernia y evolución.",
    "manejo_previo": "",
    "pasos_previos": "Las hernias proboscoides se pueden referir antes; explicar a padres signos de alarma por encarcelación.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_hernias_inguinales",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Hernias inguinales",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Consulta externa / urgencias según condición",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Toda hernia inguinal debe referirse al momento del diagnóstico.",
    "signos_alarma_urgencias": "Encarcelamiento con edema, eritema o dolor intenso en área inguinal; hernia inguinal con ovario incluido en niñas.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "US inguinal en caso de duda diagnóstica.",
    "requisitos_expediente": "Valorar en supino y bipedestación; solicitar pujo; se puede solicitar registro fotográfico a los padres.",
    "manejo_previo": "",
    "pasos_previos": "Explicar a padres signos de alarma por encarcelación.",
    "no_corresponde_o_destino_alterno": "Urgencias si encarcelada o con ovario incluido.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_hidrocele_quiste_cordon",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Hidrocele y quiste del cordón espermático",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Consulta externa / urgencias si complicado",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Hidrocele o quiste del cordón espermático si persiste luego de los 2 años de edad.",
    "signos_alarma_urgencias": "Hidrocele a tensión con eritema y dolor asociado.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "US inguinal si duda diagnóstica de hernia o masa quística.",
    "requisitos_expediente": "Valorar cambios de volumen y transiluminación.",
    "manejo_previo": "",
    "pasos_previos": "Transiluminación para verificar hidrocele.",
    "no_corresponde_o_destino_alterno": "Urgencias si hidrocele a tensión.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_hipertrofia_labios_menores",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Hipertrofia de labios menores",
    "grupo_etario": "Niñas",
    "prioridad": "Consulta externa",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Después de los 9 años, o antes si es muy sintomático.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Sintomatología asociada.",
    "manejo_previo": "",
    "pasos_previos": "Valorar severidad de los síntomas.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_malformaciones_anorrectales",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Malformaciones anorrectales",
    "grupo_etario": "Niños y recién nacidos",
    "prioridad": "Diagnóstico / urgencia neonatal",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Referir al momento del diagnóstico.",
    "signos_alarma_urgencias": "Recién nacidos con ano imperforado sin fístula visible.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción anatómica del orificio anal y del periné.",
    "manejo_previo": "",
    "pasos_previos": "Reconocer orificio anal a menos de 2 cm de la base del escroto o de la horquilla posterior de la vulva, periné plano y pliegue interglúteo mal definido.",
    "no_corresponde_o_destino_alterno": "Neonatología del Hospital Nacional de Niños si recién nacido con ano imperforado sin fístula visible.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_parafimosis",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Parafimosis",
    "grupo_etario": "Niños",
    "prioridad": "Urgencias",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Al momento al servicio de emergencias.",
    "signos_alarma_urgencias": "Parafimosis como urgencia quirúrgica.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción del cuadro agudo.",
    "manejo_previo": "",
    "pasos_previos": "Canalización inmediata a emergencias.",
    "no_corresponde_o_destino_alterno": "Urgencias.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023 / Cirugía Pediátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_quiste_tirogloso",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Quiste tirogloso",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Referir al momento del diagnóstico.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Pruebas de función tiroidea.",
    "gabinete_requerido": "US de cuello.",
    "requisitos_expediente": "Masa quística en línea media anterior al hioides que se moviliza con la lengua.",
    "manejo_previo": "",
    "pasos_previos": "Diferenciar de otras masas cervicales.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica 2020 / HCN 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_quistes_fistulas_cervicales",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Quistes o fístulas cervicales / branquiales",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad / consulta externa según documento",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Quistes o fístulas cervicales deben referirse al momento del diagnóstico en el lineamiento 2020; en el protocolo local 2023 las branquiales se refieren al año de edad.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Diferenciar de adenopatías; descartar tiroides ectópica cuando corresponda.",
    "manejo_previo": "",
    "pasos_previos": "Reconocer masa lateral al cuello anterior al ECM o remanente cartilaginoso.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "Existe variación entre lineamiento 2020 y protocolo local 2023; conviene validar la regla operativa local antes de congelar la app final.",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica 2020 / HCN 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_general",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Referencia general a Cirugía Pediátrica",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Según patología y urgencia",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Patologías priorizadas descritas en el lineamiento con capacidad resolutiva agotada en primer nivel.",
    "signos_alarma_urgencias": "Dolor abdominal agudo; escroto agudo; sangrado digestivo; masa abdominal; masa torácica; parafimosis.",
    "examenes_laboratorio": "Según patología.",
    "gabinete_requerido": "Según patología.",
    "requisitos_expediente": "Centro de procedencia; identificación del usuario; antecedentes heredofamiliares, alergias, patológicos y quirúrgicos; sintomatología, tiempo de evolución y tratamiento recibido; antropometría y examen físico; laboratorios y gabinete relacionados; justificación del motivo de referencia o impresión diagnóstica que demuestre agotamiento del primer nivel.",
    "manejo_previo": "",
    "pasos_previos": "Verificar si corresponde realmente a Cirugía Pediátrica.",
    "no_corresponde_o_destino_alterno": "Adenopatías, craneosinostosis, constipación, dolor abdominal crónico y RGE a Pediatría; hemangiomas a Pediatría o Dermatología; malformaciones urogenitales y varicocele a Urología; nevus a Dermatología o Pediatría; cuadros agudos definidos a Urgencias.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cirugia_pediatrica_torsion_testicular",
    "especialidad": "Cirugía Pediátrica",
    "condicion": "Torsión testicular",
    "grupo_etario": "Niños y adolescentes",
    "prioridad": "Urgencias",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Toda torsión testicular debe referirse al momento al servicio de emergencias.",
    "signos_alarma_urgencias": "Escroto agudo.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "No retrasar traslado solicitando estudios complementarios.",
    "manejo_previo": "",
    "pasos_previos": "Canalización inmediata.",
    "no_corresponde_o_destino_alterno": "Urgencias.",
    "observaciones": "No retrasar el traslado solicitando estudios complementarios.",
    "alertas": [],
    "fuente": [
      "Cirugía Pediátrica Hospital Ciudad Neily 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "derm_leishmaniasis",
    "especialidad": "Dermatología",
    "condicion": "Leishmaniasis cutánea",
    "grupo_etario": "Todas las edades",
    "prioridad": "Dermatología / referencia si refractaria o complicada",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Casos refractarios a tratamiento; sospecha de formas complejas o necesidad de valoración especializada.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Frotis por Leishmania.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia clínica detallada con nexo epidemiológico; frotis por Leishmania; tratamiento recibido.",
    "manejo_previo": "",
    "pasos_previos": "Notificación obligatoria; Glucantime 20 mg/kg/día (no más de 3 ampollas IM) por 20 días según el material cargado.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "La notificación es obligatoria.",
    "alertas": [],
    "fuente": [
      "Criterios de referencia Dermatología",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "derm_onicomicosis",
    "especialidad": "Dermatología",
    "condicion": "Onicomicosis",
    "grupo_etario": "Todas las edades",
    "prioridad": "Dermatología / Medicina Familiar",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Caso confirmado que amerita tratamiento específico y valoración.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "KOH; cultivo por hongos; PFH; PFR; cultivo por piógenos si coloración verde.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia clínica detallada; evolución; tratamiento recibido.",
    "manejo_previo": "",
    "pasos_previos": "Confirmar etiología micótica o bacteriana antes de referir.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "Si coloración verde, pensar en Pseudomona.",
    "alertas": [],
    "fuente": [
      "Criterios de referencia Dermatología",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "derm_pitiriasis_versicolor",
    "especialidad": "Dermatología",
    "condicion": "Pitiriasis versicolor",
    "grupo_etario": "Todas las edades",
    "prioridad": "Dermatología si refractaria",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Persistencia o mala respuesta al tratamiento inicial.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "KOH; cultivo por Malassezia; PFH.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia clínica detallada; tratamiento recibido incluyendo dosificación.",
    "manejo_previo": "",
    "pasos_previos": "Miconazol tópico BID por 30 días; ácido salicílico 5% como exfoliante; shampoo de brea; evitar humedad.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Criterios de referencia Dermatología",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "derm_tina_capitis_querion",
    "especialidad": "Dermatología",
    "condicion": "Tiña capitis y Querión de Celso",
    "grupo_etario": "Frecuente en pediatría",
    "prioridad": "Dermatología / Medicina Familiar según evolución",
    "cie10_sugeridos": [
      "B35"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Caso que requiere seguimiento especializado o tratamiento sistémico.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Frotis; cultivo por hongos; PFH.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia clínica detallada; tratamiento recibido incluyendo dosificación.",
    "manejo_previo": "",
    "pasos_previos": "Tomar frotis y cultivo; griseofulvina 15-20 mg/kg/día; miconazol tópico BID; shampoo de brea.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "No drenar el querión.",
    "alertas": [],
    "fuente": [
      "Criterios de referencia Dermatología",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "derm_tinas_candidas",
    "especialidad": "Dermatología",
    "condicion": "Tiñas y cándidas",
    "grupo_etario": "Todas las edades según contexto clínico",
    "prioridad": "Dermatología si mala respuesta",
    "cie10_sugeridos": [
      "B35"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Mala respuesta al tratamiento inicial o necesidad de tratamiento oral.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Examen directo; cultivo por hongos; PFH.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia clínica detallada; tratamiento recibido incluyendo dosificación; evolución.",
    "manejo_previo": "",
    "pasos_previos": "Miconazol BID por 30 días; considerar hidroxicina o clorfeniramina VO; control de fómites y humedad; control glicémico si aplica.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "Si no responde, enviar con PFH para valorar tratamiento oral.",
    "alertas": [],
    "fuente": [
      "Criterios de referencia Dermatología",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "derm_verrugas_condilomatosis",
    "especialidad": "Dermatología",
    "condicion": "Verrugas víricas y condilomatosis",
    "grupo_etario": "Todas las edades según contexto clínico",
    "prioridad": "Dermatología si refractaria",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Lesiones refractarias al tratamiento de primer nivel; condilomatosis que amerite estudio y manejo especializado.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "VIH y VDRL en condilomas.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia clínica detallada; tratamiento recibido; en condilomas solicitar VIH y VDRL.",
    "manejo_previo": "",
    "pasos_previos": "Ácido salicílico en colodión BID; podofilina tópica cuando corresponda; electrofulguración según disponibilidad y criterio clínico.",
    "no_corresponde_o_destino_alterno": "Proctología cuando amerite por localización anorrectal.",
    "observaciones": "Referir las lesiones refractarias al tratamiento del primer nivel.",
    "alertas": [],
    "fuente": [
      "Criterios de referencia Dermatología",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_rinosinusitis_bacteriana",
    "especialidad": "EBAIS / Urgencias / Pediatría",
    "condicion": "Rinosinusitis bacteriana aguda en niños y niñas",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Según severidad y complicaciones",
    "cie10_sugeridos": [
      "K21",
      "J32",
      "R51",
      "J30"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Síntomas presentes por ≥10 días sin mejoría; fiebre ≥39°C por >3 días en presentación grave; empeoramiento después de mejoría inicial entre los días 6 y 7.",
    "signos_alarma_urgencias": "Celulitis preseptal/orbitaria; absceso subperióstico u orbitario; hinchazón periorbitaria, dolor con movimientos oculares, quemosis, proptosis, limitación ocular, diplopía, pérdida de visión.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "TAC para complicaciones orbitarias.",
    "requisitos_expediente": "Curso clínico; fiebre; tos; secreción/obstrucción nasal; cefalea o dolor facial; diferenciales considerados.",
    "manejo_previo": "",
    "pasos_previos": "Diferenciar rinosinusitis viral vs bacteriana por persistencia, gravedad o empeoramiento.",
    "no_corresponde_o_destino_alterno": "Considerar rinitis alérgica, cuerpo extraño nasal, adenoides infectados, reflujo gastroesofágico o tosferina en fase catarral.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Rinosinusitis bacteriana aguda 2025-2030",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "infectologia_meningitis_bacteriana",
    "especialidad": "Emergencias / Infectología / Pediatría / Medicina Interna",
    "condicion": "Sospecha de meningitis bacteriana",
    "grupo_etario": "Todas las edades",
    "prioridad": "Emergencia / notificación obligatoria",
    "cie10_sugeridos": [
      "R51"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Sospecha por fiebre, cefalea, rigidez de nuca, signos meníngeos, alteración mental, compromiso sistémico o cuadro compatible.",
    "signos_alarma_urgencias": "Alteración conciencia, signos meníngeos, sepsis, convulsiones, deterioro rápido, lactante febril con compromiso.",
    "examenes_laboratorio": "Hospital: LCR, cultivo, PCR y bacteriología según protocolo.",
    "gabinete_requerido": "Neuroimagen si indicada antes de PL.",
    "requisitos_expediente": "Inicio síntomas, estado vacunal, antecedentes, examen físico, datos para notificación.",
    "manejo_previo": "",
    "pasos_previos": "No manejo ambulatorio; referir y activar vigilancia/notificación.",
    "no_corresponde_o_destino_alterno": "Emergencias hospitalarias.",
    "observaciones": "Alta letalidad y discapacidad permanente potencial.",
    "alertas": [],
    "fuente": [
      "Protocolo meningitis bacteriana 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "lumbar_cauda_equina",
    "especialidad": "Emergencias / Neurocirugía / Ortopedia",
    "condicion": "Síndrome de cauda equina",
    "grupo_etario": "Sin límite de edad",
    "prioridad": "Urgencia",
    "cie10_sugeridos": [
      "G83.4"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Sospecha de cauda equina debe referirse para atención inmediata.",
    "signos_alarma_urgencias": "Retención urinaria, incontinencia fecal, anestesia en silla de montar, déficit neurológico extenso/progresivo.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Rx si disponibles; estudios avanzados en nivel resolutivo.",
    "requisitos_expediente": "Referencia completa, examen físico/neurológico; radiografías si disponibles sin retrasar.",
    "manejo_previo": "",
    "pasos_previos": "No retrasar referencia por estudios no disponibles.",
    "no_corresponde_o_destino_alterno": "Emergencias.",
    "observaciones": "Requiere atención inmediata.",
    "alertas": [],
    "fuente": [
      "Patología lumbar CCSS 2024-2028",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "neurologia_ictus_agudo",
    "especialidad": "Emergencias / Neurología",
    "condicion": "Sospecha de ictus / ECV isquémico agudo",
    "grupo_etario": "Todas las edades",
    "prioridad": "Emergencia tiempo-dependiente",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Inicio súbito de asimetría facial, debilidad de mano/pierna, alteración del lenguaje o síntomas compatibles; activar traslado inmediato.",
    "signos_alarma_urgencias": "CAMALEÓN/Cincinnati positivo, déficit neurológico brusco, lenguaje alterado, debilidad unilateral.",
    "examenes_laboratorio": "Hospital: hemograma, coagulación, renal, electrolitos, troponina, glicemia.",
    "gabinete_requerido": "TAC sin contraste inmediata; angioTAC en seleccionados.",
    "requisitos_expediente": "Hora de inicio o último visto normal, estado funcional previo, SV, glicemia, medicación, antecedentes, escala si aplica.",
    "manejo_previo": "",
    "pasos_previos": "No retrasar traslado; O2 si SatO2 <94%; vía periférica; corregir hipoglicemia; no antihipertensivos/antiagregantes/anticoagulantes durante traslado salvo protocolo.",
    "no_corresponde_o_destino_alterno": "911/CORE/Emergencias; no consulta externa.",
    "observaciones": "Ventana trombólisis 4.5 h; trombectomía 6 h o mayor con imagen avanzada.",
    "alertas": [],
    "fuente": [
      "Protocolo ECV isquémico agudo CCSS 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "neurologia_encefalitis_meningoencefalitis",
    "especialidad": "Emergencias / Neurología / Infectología",
    "condicion": "Sospecha de encefalitis o meningoencefalitis viral",
    "grupo_etario": "Todas las edades",
    "prioridad": "Emergencia / vigilancia epidemiológica",
    "cie10_sugeridos": [
      "R51"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Fiebre con cefalea/meningitis aséptica, erupción, o cuadro grave con cefalea repentina, fiebre alta, signos meníngeos, alteración conciencia, temblores, convulsiones o parálisis flácida.",
    "signos_alarma_urgencias": "Alteración conciencia, convulsiones, signos meníngeos, fiebre alta, parálisis flácida, deterioro neurológico.",
    "examenes_laboratorio": "Muestras según protocolo; LCR en hospital.",
    "gabinete_requerido": "TAC/RMN/EEG según indicación.",
    "requisitos_expediente": "Historia epidemiológica, exposición, fecha de inicio, síntomas neurológicos, examen físico/neurológico.",
    "manejo_previo": "",
    "pasos_previos": "Detección, notificación, atención e investigación coordinada.",
    "no_corresponde_o_destino_alterno": "Emergencias; no ambulatorio si compromiso neurológico.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Protocolo encefalitis y meningoencefalitis virales Costa Rica",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_crup",
    "especialidad": "Emergencias/Urgencias pediátricas",
    "condicion": "Laringitis obstructiva aguda o crup",
    "grupo_etario": "Predominio 6 meses a 3 años",
    "prioridad": "Según escala de Westley",
    "cie10_sugeridos": [
      "R13",
      "H66",
      "J05.0"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Diagnóstico clínico caracterizado por tos perruna, voz ronca/disfonía y estridor predominantemente inspiratorio.",
    "signos_alarma_urgencias": "Estridor en reposo; palidez o cianosis; episodios de tos graves; salivación excesiva o disfagia; alteración del estado de conciencia; cualquiera de los anteriores asociado a fiebre >38.5 °C; persistencia >7 días; reaparición de síntomas.",
    "examenes_laboratorio": "No se requieren de rutina.",
    "gabinete_requerido": "No se requieren estudios radiológicos de rutina.",
    "requisitos_expediente": "Clasificación de gravedad por escala de Westley; valoración de estridor, retracciones, entrada de aire, cianosis y nivel de conciencia.",
    "manejo_previo": "",
    "pasos_previos": "Clasificar gravedad y definir manejo ambulatorio o intrahospitalario.",
    "no_corresponde_o_destino_alterno": "Considerar epiglotitis, traqueitis bacteriana o absceso retrofaríngeo como diagnósticos diferenciales.",
    "observaciones": "La mayoría de casos son leves y resuelven en 48 horas.",
    "alertas": [],
    "fuente": [
      "Crup 2025-2030",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "lumbar_lumbago_ciatica",
    "especialidad": "Fisiatría de la red / Ortopedia",
    "condicion": "Lumbago con ciática / ciática",
    "grupo_etario": "Sin límite de edad",
    "prioridad": "Prioridad 3; urgencia si banderas rojas",
    "cie10_sugeridos": [
      "M54.3",
      "G83.4"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Lumbago con ciática persistente sin banderas rojas puede referirse a Fisiatría según red; con criterios quirúrgicos, referir según red.",
    "signos_alarma_urgencias": "Cauda equina, déficit neurológico, fiebre, cáncer, pérdida de peso, trauma, inmunosupresión.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Rx AP/lateral columna con carga; Rx AP/lateral pelvis.",
    "requisitos_expediente": "ALICIA, examen neurológico, limitación funcional, manejo y respuesta.",
    "manejo_previo": "",
    "pasos_previos": "Analgesia, educación, actividad física, modificación de actividades.",
    "no_corresponde_o_destino_alterno": "Emergencias/Ortopedia/Neurocirugía ante banderas rojas.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Patología lumbar CCSS 2024-2028",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "gastro-disfagia",
    "especialidad": "Gastroenterología",
    "condicion": "Disfagia",
    "grupo_etario": "grupo: Mayores de 13 años\nexclusiones: Menores de 13 años\nGestantes\nEncamamiento prolongado",
    "prioridad": "Consulta externa prioridad",
    "cie10_sugeridos": [
      "R13"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Dificultad al paso de alimentos por el esófago.",
    "signos_alarma_urgencias": "Patología esofágica aguda según red de urgencias cuando corresponda.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Aportar esofagograma si se refiere\nGastroscopía con biopsias según evolución",
    "requisitos_expediente": "Descripción de la disfagia y evolución",
    "manejo_previo": "",
    "pasos_previos": "Adjuntar esofagograma si está disponible.\nSi gastroscopía con biopsias es negativa y persisten síntomas, referir a consulta de gastroenterología.",
    "no_corresponde_o_destino_alterno": "Urgencias si se sospecha patología esofágica aguda.",
    "observaciones": "Fuente: Gastroenterología 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: Gastroenterología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "gastro-pirosis-reflujo-rutina",
    "especialidad": "Gastroenterología",
    "condicion": "Pirosis / reflujo (ERGE)",
    "grupo_etario": "grupo: Mayores de 13 años\nexclusiones: Menores de 13 años\nGestantes\nEncamamiento prolongado",
    "prioridad": "Consulta externa prioridad",
    "cie10_sugeridos": [
      "K21"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Ardor o quemadura retroesternal.\nPresencia de contenido gástrico en boca o garganta.\nReferir a gastroscopía de rutina según criterio del lineamiento.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Gastroscopía de rutina cuando corresponda",
    "requisitos_expediente": "Sintomatología y evolución clínica",
    "manejo_previo": "Manejo médico en primer nivel según evolución clínica.",
    "pasos_previos": "Diferenciar esofagitis A/B versus C/D cuando exista estudio endoscópico.",
    "no_corresponde_o_destino_alterno": "Continuar manejo en primer nivel si no reúne criterios de referencia adicional.",
    "observaciones": "Esofagitis C y D se refieren a consulta de gastroenterología; esofagitis A y B no ameritan control endoscópico, solo manejo en primer nivel. Fuente: Gastroenterología 2021.",
    "alertas": [],
    "fuente": [
      "Esofagitis C y D se refieren a consulta de gastroenterología; esofagitis A y B no ameritan control endoscópico, solo manejo en primer nivel. Fuente: Gastroenterología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "gastro_pirosis_reflujo",
    "especialidad": "Gastroenterología",
    "condicion": "Pirosis / reflujo gastroesofágico",
    "grupo_etario": "Mayores de 13 años",
    "prioridad": "Consulta externa prioridad",
    "cie10_sugeridos": [
      "K21"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Ardor o quemadura retroesternal; presencia de contenido gástrico en boca o garganta.",
    "signos_alarma_urgencias": "Patología esofágica aguda; sangrado digestivo; dolor abdominal agudo.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Gastroscopía de rutina según criterio.",
    "requisitos_expediente": "Sintomatología y evolución clínica; tratamiento recibido.",
    "manejo_previo": "",
    "pasos_previos": "Manejo médico en primer nivel; revisar endoscopia previa.",
    "no_corresponde_o_destino_alterno": "Continuar manejo en primer nivel si no reúne criterios adicionales.",
    "observaciones": "Esofagitis C y D se refieren a Gastroenterología; A y B no ameritan control endoscópico, solo manejo en primer nivel.",
    "alertas": [],
    "fuente": [
      "Gastroenterología 2021",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "gastro_ref_general",
    "especialidad": "Gastroenterología",
    "condicion": "Referencia general a gastroenterología",
    "grupo_etario": "Mayores de 13 años",
    "prioridad": "Urgente / Prioridad / A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuando la complejidad del cuadro requiera abordaje por gastroenterología y cumpla criterios específicos del lineamiento.",
    "signos_alarma_urgencias": "Sangrado digestivo alto o bajo; dolor abdominal agudo; gastroenteritis aguda; enfermedad inflamatoria intestinal descompensada; obstrucción intestinal; pancreatitis aguda; encefalopatía hepática; ascitis grado 3; patología esofágica aguda.",
    "examenes_laboratorio": "Química sanguínea y hemograma recientes; laboratorios pertinentes según patología.",
    "gabinete_requerido": "Gabinete según patología.",
    "requisitos_expediente": "Centro de procedencia; médico y fecha; edad; antecedentes; síntomas y tiempo de evolución; tratamiento recibido; examen físico; laboratorios y gabinete.",
    "manejo_previo": "",
    "pasos_previos": "Verificar exclusiones; adjuntar copias actualizadas de laboratorios; definir prioridad.",
    "no_corresponde_o_destino_alterno": "Urgencias si cuadro urgente; hernia hiatal mayor de 5 cm a Cirugía General.",
    "observaciones": "Excluye síndrome digestivo irritable sin signos de alarma, hemorroides y otros definidos en el lineamiento.",
    "alertas": [],
    "fuente": [
      "Gastroenterología 2021",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "gastro-generales-2021",
    "especialidad": "Gastroenterología",
    "condicion": "Referencia general a gastroenterología desde I nivel",
    "grupo_etario": "grupo: Mayores de 13 años\nexclusiones: Menores de 13 años\nMujeres gestantes\nPersonas en encamamiento prolongado",
    "prioridad": "Urgente / Prioridad / A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuando la complejidad del cuadro requiera abordaje por gastroenterología y cumpla criterios específicos del lineamiento.",
    "signos_alarma_urgencias": "Sangrado digestivo alto\nSangrado digestivo bajo\nDolor abdominal agudo\nGastroenteritis aguda\nEnfermedad inflamatoria intestinal descompensada\nObstrucción intestinal\nPancreatitis aguda\nEncefalopatía hepática descompensada\nAscitis grado 3 severa\nSospecha de patología esofágica aguda",
    "examenes_laboratorio": "Laboratorios pertinentes según patología\nQuímica sanguínea y hemograma no mayores de 3 meses\nPara hepatopatía: laboratorios actualizados no mayores a 6 meses",
    "gabinete_requerido": "Estudios de gabinete solicitados según patología",
    "requisitos_expediente": "Nombre del centro de procedencia\nNombre del médico que refiere y fecha\nEdad del usuario\nAntecedentes patológicos y no patológicos\nSintomatología con tiempo de evolución\nTratamiento recibido\nExamen físico completo dirigido\nLaboratorios\nEstudios de gabinete según patología",
    "manejo_previo": "Debe consignarse tratamiento recibido antes de la referencia.",
    "pasos_previos": "Verificar que no corresponda a una condición excluida del lineamiento.\nAdjuntar copia actualizada de laboratorios.\nDefinir prioridad: urgencia, prioridad o cupo.",
    "no_corresponde_o_destino_alterno": "Urgencias según red si es cuadro urgente; hernia hiatal mayor de 5 cm a Cirugía General; otras condiciones excluidas continúan en primer nivel o especialidad correspondiente.",
    "observaciones": "No referir síndrome digestivo irritable sin signos de alarma, hemorroides, pancreatitis, masa epigástrica, entre otros excluidos expresamente. Fuente: LT.GM.DDSS-AAIP-06052021.",
    "alertas": [],
    "fuente": [
      "No referir síndrome digestivo irritable sin signos de alarma, hemorroides, pancreatitis, masa epigástrica, entre otros excluidos expresamente. Fuente: LT.GM.DDSS-AAIP-06052021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "gastro-dispepsia",
    "especialidad": "Gastroenterología",
    "condicion": "Síndrome dispéptico",
    "grupo_etario": "grupo: Mayores de 13 años\nexclusiones: Menores de 13 años\nGestantes\nEncamamiento prolongado",
    "prioridad": "Consulta externa prioridad",
    "cie10_sugeridos": [
      "D50.9",
      "D64.9"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Disconfort abdominal alto, gastralgia o distensión.\nReferir según edad, signos de alarma y respuesta al tratamiento.",
    "signos_alarma_urgencias": "Signos de alarma como anemia, masa palpable o pérdida de peso pueden acelerar referencia y estudio.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Gastroscopía si no hay respuesta en 3 meses al tratamiento médico o si hay signos de alarma",
    "requisitos_expediente": "Edad\nPresencia o ausencia de signos de alarma\nTratamiento recibido y respuesta",
    "manejo_previo": "Tratamiento médico en primer nivel por 3 meses cuando corresponda.",
    "pasos_previos": "Menores de 40 años sin signos de alarma: considerar tratamiento en primer nivel.\nSi no hay respuesta en 3 meses, solicitar gastroscopía.\nReferir todo paciente con signos de alarma sin endoscopia reciente.\nMayores de 40 años sin signos de alarma: referir si no cuenta con endoscopia reciente de 3 años o menos.",
    "no_corresponde_o_destino_alterno": "Continuar manejo en primer nivel cuando no reúna criterios de alarma o refractariedad.",
    "observaciones": "Si la gastroscopía es negativa no amerita control. Fuente: Gastroenterología 2021.",
    "alertas": [],
    "fuente": [
      "Si la gastroscopía es negativa no amerita control. Fuente: Gastroenterología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_comorbilidades_descompensadas",
    "especialidad": "Geriatría",
    "condicion": "Comorbilidades descompensadas con repercusión funcional",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Cita con prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Medicina Familiar / II nivel según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Dos o más enfermedades crónicas complicadas con repercusiones funcionales en el área física, psíquica y social, o con esquemas terapéuticos complejos que requieran readecuación farmacológica.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Exámenes de laboratorio y gabinete según patología; pruebas de función tiroidea.",
    "gabinete_requerido": "EKG.",
    "requisitos_expediente": "Lista completa de medicamentos, dosis y frecuencia.",
    "manejo_previo": "",
    "pasos_previos": "Documentar la repercusión funcional y la complejidad farmacológica.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_deterioro_funcional_subagudo",
    "especialidad": "Geriatría",
    "condicion": "Deterioro funcional agudo o subagudo sin causa aparente",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Cita con prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Deterioro funcional agudo o subagudo menor a tres meses sin causa aparente.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma; pruebas de función renal; pruebas de función tiroidea; general de orina.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Documentar deterioro del estado funcional previo.",
    "manejo_previo": "",
    "pasos_previos": "Comentar caso con especialista en Geriatría previo a referir.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_enfermedad_renal_cronica",
    "especialidad": "Geriatría",
    "condicion": "Enfermedad renal crónica con multimorbilidad y polifarmacia",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Cita a cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Personas adultas mayores con múltiples patologías y polifarmacia con índice albúmina/creatinina mayor a 300 mg/g y proteína/creatinina mayor a 500 mg/g.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Pruebas de función renal; índice de albuminuria y creatinuria.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Evolución de pruebas de función renal.",
    "manejo_previo": "",
    "pasos_previos": "Documentar multimorbilidad y polifarmacia.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_incontinencia_urinaria",
    "especialidad": "Geriatría",
    "condicion": "Incontinencia urinaria en persona adulta mayor",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Cita a cupo",
    "cie10_sugeridos": [
      "N39.3",
      "N39.4"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Valoración geriátrica de incontinencia urinaria con valoración previa por Ginecología o Urología según corresponda.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma; pruebas de función renal, hepática y tiroidea; APE; general de orina.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Debe consignarse valoración previa por Ginecología o Urología.",
    "manejo_previo": "",
    "pasos_previos": "Valorar referencia a clínica de incontinencia del establecimiento o del HNGG.",
    "no_corresponde_o_destino_alterno": "Clínica de incontinencia del establecimiento o del HNGG cuando corresponda.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_malnutricion",
    "especialidad": "Geriatría",
    "condicion": "Malnutrición con factores de riesgo múltiple y repercusión funcional",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Cita a cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Estados de malnutrición con factores de riesgo múltiple y repercusión funcional.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Pruebas de función renal, hepática y tiroidea; hemograma; proteínas totales y fraccionadas; electrolitos; glicemia; perfil lipídico.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción de la repercusión funcional.",
    "manejo_previo": "",
    "pasos_previos": "Hacer referencia concomitante a Nutrición; realizar notificación obligatoria cuando corresponda.",
    "no_corresponde_o_destino_alterno": "Nutrición.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_osteoporosis",
    "especialidad": "Geriatría",
    "condicion": "Osteoporosis / osteopenia documentada",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Cita a cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Osteopenia documentada con densitometría, o fractura osteoporótica.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Calcio; fósforo; función renal; función tiroidea.",
    "gabinete_requerido": "Densitometría.",
    "requisitos_expediente": "Adjuntar reporte o copia de densitometría.",
    "manejo_previo": "",
    "pasos_previos": "Puede valorarse en conjunto con Endocrinología.",
    "no_corresponde_o_destino_alterno": "Endocrinología en valoración conjunta cuando corresponda.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_perdida_peso_involuntaria",
    "especialidad": "Geriatría",
    "condicion": "Pérdida de peso involuntaria clínicamente significativa",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Cita con prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Pérdida del 5% del peso corporal total en 3 meses o del 10% en 6 meses.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma completo; pruebas de función renal, hepática y tiroidea; proteínas totales y fraccionadas; electrolitos; glicemia; perfil de lípidos.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Cuantificación del peso perdido.",
    "manejo_previo": "",
    "pasos_previos": "Hacer referencia concomitante a Nutrición; revisar cavidad oral y valorar referencia a Odontología.",
    "no_corresponde_o_destino_alterno": "Nutrición y Odontología según hallazgos.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_general",
    "especialidad": "Geriatría",
    "condicion": "Referencia general a Geriatría",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Según síndrome geriátrico; algunas condiciones con cita prioritaria",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Síndromes geriátricos descritos en lineamiento, por ejemplo síndrome de caídas y otras condiciones funcionales complejas.",
    "signos_alarma_urgencias": "Caídas recientes con deterioro funcional agudo deben ir a Emergencias/Urgencias.",
    "examenes_laboratorio": "Según evento, por ejemplo en síndrome de caídas: hemograma, glicemia, electrolitos, PFR, PFT.",
    "gabinete_requerido": "EKG para síndrome de caídas; otros según caso.",
    "requisitos_expediente": "Justificación clara del motivo de referencia; impresión diagnóstica CIE-10; exámenes de laboratorio y gabinete de los últimos 3 meses que sustenten la sospecha diagnóstica; todos los medicamentos y dosis, terapias alternativas o privadas.",
    "manejo_previo": "",
    "pasos_previos": "Comentar a especialista de Geriatría los tributarios de cita prioritaria; si no se localiza, canalizar por Jefatura de Consulta Externa.",
    "no_corresponde_o_destino_alterno": "Urgencias en deterioro funcional agudo post caída.",
    "observaciones": "La contrarreferencia debe incluir ajustes de medicación, seguimiento, abordaje y plan de cuidados.",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_sindrome_caidas",
    "especialidad": "Geriatría",
    "condicion": "Síndrome de caídas",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Cita con prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Dos o más caídas en el último año, o caída con secuelas funcionales sin control en Geriatría.",
    "signos_alarma_urgencias": "Caídas recientes con deterioro funcional agudo.",
    "examenes_laboratorio": "Hemograma; glicemia; electrolitos; pruebas de función renal y tiroidea.",
    "gabinete_requerido": "EKG.",
    "requisitos_expediente": "Documentar estado funcional previo al evento y deterioro posterior; si post cirugía de fractura de cadera, anotar tipo de cirugía realizada.",
    "manejo_previo": "",
    "pasos_previos": "Comentar caso con especialista en Geriatría previo a referir cuando corresponda.",
    "no_corresponde_o_destino_alterno": "Emergencias o Urgencias si caída reciente con deterioro funcional agudo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_sindrome_depresivo",
    "especialidad": "Geriatría",
    "condicion": "Síndromes depresivos en persona adulta mayor",
    "grupo_etario": "Persona adulta mayor",
    "prioridad": "Emergencia o cita a cupo según gravedad",
    "cie10_sugeridos": [
      "F32",
      "F33",
      "F29"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Síndrome depresivo sin ideación suicida pero con deterioro funcional previo documentado.",
    "signos_alarma_urgencias": "Ideación suicida o estados psicóticos.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Exámenes realizados y tratamiento recibido, con dosis y tiempo de duración.",
    "manejo_previo": "",
    "pasos_previos": "Definir si se trata de emergencia psiquiátrica o cita a cupo geriátrica.",
    "no_corresponde_o_destino_alterno": "Psiquiatría o Emergencias si hay ideación suicida o psicosis.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "geriatria_memoria_cognicion",
    "especialidad": "Geriatría",
    "condicion": "Trastorno de memoria, sospecha de deterioro cognitivo o síndromes demenciales",
    "grupo_etario": "Personas de 60 años o más",
    "prioridad": "Cita a cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Trastorno de memoria que afecta actividades instrumentales de la vida diaria con al menos tres meses de evolución.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma; función hepática y renal; electrolitos; función tiroidea; VDRL; VIH; glicemia; perfil lipídico; vitamina B12 y ácido fólico.",
    "gabinete_requerido": "EKG.",
    "requisitos_expediente": "La persona debe acudir acompañada de un familiar cercano o persona de confianza.",
    "manejo_previo": "",
    "pasos_previos": "Documentar claramente el impacto funcional.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "Se pueden referir personas de 60 años.",
    "alertas": [],
    "fuente": [
      "Geriatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "iu_abordaje_inicial",
    "especialidad": "Incontinencia urinaria",
    "condicion": "Abordaje inicial de la mujer con incontinencia urinaria en primer nivel",
    "grupo_etario": "Mujer adulta",
    "prioridad": "Primer nivel / seguimiento inicial",
    "cie10_sugeridos": [
      "N39.3",
      "N39.4"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Toda mujer con sospecha o diagnóstico de incontinencia urinaria debe recibir abordaje integral inicial antes de referir cuando corresponda.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Motivo de consulta; historia clínica dirigida; impacto en calidad de vida; tratamientos previos; respuesta al manejo inicial.",
    "manejo_previo": "",
    "pasos_previos": "Micción horaria; reeducación vesical; control de líquidos; evitar estreñimiento; control de peso; compensación de crónicas; modificaciones del ambiente.",
    "no_corresponde_o_destino_alterno": "Continuar manejo en primer nivel si la usuaria responde al tratamiento conservador inicial.",
    "observaciones": "El manejo conservador es primera línea.",
    "alertas": [],
    "fuente": [
      "Protocolo de incontinencia urinaria 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "iu_ref_2do_3er_nivel",
    "especialidad": "Incontinencia urinaria",
    "condicion": "Criterios de referencia al segundo y tercer nivel",
    "grupo_etario": "Mujer adulta",
    "prioridad": "Referencia especializada",
    "cie10_sugeridos": [
      "N39.3",
      "N39.4"
    ],
    "nivel_referencia_sugerido": "III nivel / alta complejidad",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Deterioro significativo de calidad de vida; no respuesta al tratamiento conservador por 6 meses; prolapso urogenital estadio 3-4; antecedente de cirugía antiincontinencia; incontinencia extrauretral; cirugía oncológica pélvica; radioterapia pélvica; enfermedad neurológica.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Tiempo de evolución; calidad de vida afectada; tratamiento conservador realizado y duración; antecedentes quirúrgicos, oncológicos y neurológicos.",
    "manejo_previo": "",
    "pasos_previos": "Verificar adherencia al manejo conservador; documentar evolución clínica y repercusión funcional.",
    "no_corresponde_o_destino_alterno": "Ginecología, Urología o Geriatría según criterio y red.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Protocolo de incontinencia urinaria 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "iu_rehabilitacion",
    "especialidad": "Incontinencia urinaria",
    "condicion": "Rehabilitación de piso pélvico / fisioterapia",
    "grupo_etario": "Mujer adulta",
    "prioridad": "Tratamiento conservador especializado",
    "cie10_sugeridos": [
      "N39.3",
      "N39.4"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "No reconocimiento de musculatura del piso pélvico; Oxford 1-2; vejiga hiperactiva con o sin incontinencia no respondedora a farmacoterapia; hipertonía; incontinencia leve-moderada de urgencia, esfuerzo o mixta; urgencia urinaria; incontinencia dual; dolor pélvico; no desea cirugía o tiene contraindicación quirúrgica.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Urodinamia si ya realizó terapia física sin mejoría; EMG o imágenes si están disponibles.",
    "requisitos_expediente": "Diagnóstico médico establecido; escala de Oxford si está disponible; síntomas sensitivos y motores; apego al tratamiento previo.",
    "manejo_previo": "",
    "pasos_previos": "Reeducar si no hubo adherencia al tratamiento inicial; considerar urodinamia si ya tuvo fisioterapia sin mejoría.",
    "no_corresponde_o_destino_alterno": "Mantener o ajustar manejo conservador o farmacológico.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Protocolo de incontinencia urinaria 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "iu_psicologia",
    "especialidad": "Incontinencia urinaria / Psicología",
    "condicion": "Interconsulta a Psicología por incontinencia urinaria",
    "grupo_etario": "Mujer adulta",
    "prioridad": "Interconsulta coadyuvante",
    "cie10_sugeridos": [
      "N39.3",
      "N39.4"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Necesidad de abordaje racional, emocional y conductual; uso de sonda vesical con requerimiento de manejo psicológico; entrenamiento conductual vesical; apoyo psicológico para tratamientos con estimulación eléctrica intravaginal.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Justificación de la necesidad de acompañamiento psicológico; objetivo terapéutico esperado.",
    "manejo_previo": "",
    "pasos_previos": "La solicitud debe surgir del criterio del equipo tratante y la necesidad interdisciplinaria detectada.",
    "no_corresponde_o_destino_alterno": "Continuar intervención médica, fisioterapéutica, nutricional o social según predominio del problema.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Protocolo de incontinencia urinaria 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "iu_complicaciones_postquirurgicas",
    "especialidad": "Incontinencia urinaria / Urología / Terapia Física",
    "condicion": "Complicaciones asociadas al procedimiento quirúrgico",
    "grupo_etario": "Mujer adulta",
    "prioridad": "Continuidad en especialidad",
    "cie10_sugeridos": [
      "N39.3",
      "N39.4"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Dolor postquirúrgico musculoesquelético asociado al sitio de colocación de malla; sospecha de fístula vesicovaginal o uretrovaginal; persistencia de incontinencia; trastornos de vaciamiento vesical; extrusión de malla; urgencia urinaria; dolor.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción de complicación y evolución postquirúrgica.",
    "manejo_previo": "",
    "pasos_previos": "Terapia física si dolor musculoesquelético; referencia a Urología si sospecha de fístula.",
    "no_corresponde_o_destino_alterno": "Alta si cura o mejoría subjetiva >8 con adecuada calidad de vida; o si la usuaria rehúsa continuar o ya tiene control paralelo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Protocolo de incontinencia urinaria 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "fisiatria_algias_cronicas_no_referir",
    "especialidad": "Medicina Física y Rehabilitación / Fisiatría",
    "condicion": "Algias crónicas mecánicas sin criterios especializados",
    "grupo_etario": "Adultos",
    "prioridad": "No corresponde seguimiento por Fisiatría salvo criterios específicos",
    "cie10_sugeridos": [
      "M54.5",
      "Z51.5"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cervicalgias, dorsalgias, lumbalgias mecánicas, talalgias, coxalgias, omalgias, fibromialgia y osteoartrosis competen a primer nivel; Fisiatría no sigue dolor crónico aislado.",
    "signos_alarma_urgencias": "Banderas rojas, déficit neurológico o trauma agudo: Ortopedia/Neurocirugía/Emergencias.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Según caso.",
    "requisitos_expediente": "Si manejo intervencionista: ALICIA, examen neurológico, gabinete, manejo actual, limitación AVD/arcos.",
    "manejo_previo": "",
    "pasos_previos": "Manejo farmacológico primer nivel; terapia física/ejercicios; agotar terapéutica >3 meses si se considera infiltración.",
    "no_corresponde_o_destino_alterno": "Medicina del Dolor/Cuidados Paliativos si se agotan opciones.",
    "observaciones": "Solo manejo intervencionista referido por especialistas definidos.",
    "alertas": [],
    "fuente": [
      "Criterios referencia Fisiatría nuevos HEP",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "fisiatria_amputaciones",
    "especialidad": "Medicina Física y Rehabilitación / Fisiatría",
    "condicion": "Amputaciones",
    "grupo_etario": "Todas las edades",
    "prioridad": "Consulta externa prioritaria según impacto funcional",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Amputación para rehabilitación preprotésica, receta de prótesis, rehabilitación protésica o pérdida de control con necesidad de cambios en prótesis/aditamentos.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Estudios si complicaciones.",
    "requisitos_expediente": "Nivel de amputación, fecha, causa, estado del muñón, funcionalidad y objetivo rehabilitador.",
    "manejo_previo": "",
    "pasos_previos": "Manejo quirúrgico/cicatrización según corresponda.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Criterios referencia Fisiatría nuevos HEP",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "fisiatria_pediatrica_defecto_postural",
    "especialidad": "Medicina Física y Rehabilitación / Fisiatría",
    "condicion": "Defecto postural pediátrico",
    "grupo_etario": "Niñez/adolescencia",
    "prioridad": "Consulta externa según criterio",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Pie plano flexible: Pediatría/Ortopedia desde 5 años, grado IV o dolor. Pie plano rígido: Ortopedia cualquier edad. Genu varo después 3 años. Genu valgo si distancia intermaleolar >6 cm en mayores de 6 años; Ortopedia si >10 años o >10 cm. Torsión tibial interna desde 5 años con rotación interna y estrabismo patelar.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Rx según caso.",
    "requisitos_expediente": "Edad, dolor, limitación, mediciones y examen físico.",
    "manejo_previo": "",
    "pasos_previos": "Diferenciar variantes fisiológicas por edad.",
    "no_corresponde_o_destino_alterno": "Ortopedia si pie rígido o genu valgo severo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Criterios referencia Fisiatría nuevos HEP",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "fisiatria_rehab_general_requisitos",
    "especialidad": "Medicina Física y Rehabilitación / Fisiatría",
    "condicion": "Requisitos generales para referencia a Rehabilitación",
    "grupo_etario": "Todas las edades según condición",
    "prioridad": "Según condición clínica",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Necesidad de intervención funcional por discapacidad temporal o permanente neuromusculoesquelética, prescripción de ayudas técnicas, fortalecimiento, marcha, dolor, arcos de movilidad o retroceso funcional.",
    "signos_alarma_urgencias": "Fisiatría es consulta externa; toda emergencia debe ir a Emergencias.",
    "examenes_laboratorio": "Según condición.",
    "gabinete_requerido": "Adjuntar estudios realizados.",
    "requisitos_expediente": "Referencia legible; edad, domicilio, profesión; diagnóstico presuntivo; fecha del evento; examen físico dirigido; objetivos de rehabilitación. En lesión neurológica incluir fuerza, reflejos, Lasègue, Bragard, Wasserman, puntos de Valleix, marcha en puntas y talones.",
    "manejo_previo": "",
    "pasos_previos": "Médico tratante mantiene seguimiento, tratamiento farmacológico e incapacidades.",
    "no_corresponde_o_destino_alterno": "Emergencias si condición urgente.",
    "observaciones": "Incluir objetivo funcional de la referencia.",
    "alertas": [],
    "fuente": [
      "Criterios referencia Fisiatría nuevos HEP",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "fisiatria_ecv_secuelas",
    "especialidad": "Medicina Física y Rehabilitación / Fisiatría",
    "condicion": "Secuelas por evento cerebrovascular",
    "grupo_etario": "Todas las edades",
    "prioridad": "Prioridad; idealmente primer mes post evento",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "ECV de cualquier etiología con necesidad de rehabilitación funcional; puede referir médico general o especialista.",
    "signos_alarma_urgencias": "Sospecha de ECV agudo activa Emergencias/Código Ictus.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "TAC, RMN, US carótidas, ECO si realizados.",
    "requisitos_expediente": "Fecha del evento; tratamiento actual; NIHSS ingreso y egreso si disponible.",
    "manejo_previo": "",
    "pasos_previos": "Manejo agudo hospitalario; si internado en HEP, interconsulta a Rehabilitación.",
    "no_corresponde_o_destino_alterno": "Emergencias para ECV agudo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Criterios referencia Fisiatría nuevos HEP",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "fisiatria_lesion_medular_tce",
    "especialidad": "Medicina Física y Rehabilitación / Fisiatría",
    "condicion": "Secuelas por lesión medular o trauma craneoencefálico",
    "grupo_etario": "Todas las edades",
    "prioridad": "Prioridad; idealmente primer mes post trauma",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Secuelas funcionales por lesión medular o trauma craneoencefálico; puede referir médico general o especialista.",
    "signos_alarma_urgencias": "Trauma agudo inestable o deterioro neurológico progresivo debe ir a Emergencias/Neurocirugía.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "TAC/RMN realizados.",
    "requisitos_expediente": "Mecanismo y fecha del trauma; Glasgow al ingreso; tratamiento actual.",
    "manejo_previo": "",
    "pasos_previos": "Estabilización y manejo agudo previo.",
    "no_corresponde_o_destino_alterno": "Emergencias/Neurocirugía en trauma agudo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Criterios referencia Fisiatría nuevos HEP",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "fisiatria_postquirurgicos_ortopedicos",
    "especialidad": "Medicina Física y Rehabilitación / Fisiatría",
    "condicion": "Secuelas postquirúrgicas ortopédicas",
    "grupo_etario": "Todas las edades",
    "prioridad": "Consulta externa según secuela",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Secuelas posteriores a terapia física en reemplazo de cadera, rodilla, hombro, acromioplastía, LCA/meniscos: dolor crónico, deformidad, trastorno de marcha o contractura.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Estudios ortopédicos.",
    "requisitos_expediente": "Visto bueno de Ortopedia para movilización/carga si aplica; describir secuela.",
    "manejo_previo": "",
    "pasos_previos": "Terapia física postoperatoria inmediata.",
    "no_corresponde_o_destino_alterno": "Ortopedia debe referir si persisten secuelas.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Criterios referencia Fisiatría nuevos HEP",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "fisiatria_paralisis_facial",
    "especialidad": "Medicina Física y Rehabilitación / Terapia Física",
    "condicion": "Parálisis facial aguda",
    "grupo_etario": "Todas las edades",
    "prioridad": "Prioritario; idealmente <7 días",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Parálisis facial debe referirse desde Emergencias a Terapia Física como prioritaria en fase aguda.",
    "signos_alarma_urgencias": "Descartar signos centrales/ECV.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Fecha de inicio, lateralidad, severidad, examen neurológico.",
    "manejo_previo": "",
    "pasos_previos": "Prednisolona 1 mg/kg/día o 50 mg/día por 10 días en adultos según criterio; protección ocular y educación.",
    "no_corresponde_o_destino_alterno": "Emergencias/Neurología si signos centrales.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Criterios referencia Fisiatría nuevos HEP",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "paliativos-dolor-cronico-dificil-manejo",
    "especialidad": "Medicina Paliativa y Control del Dolor",
    "condicion": "Dolor crónico de difícil manejo",
    "grupo_etario": "grupo: Según criterio clínico",
    "prioridad": "Cupo",
    "cie10_sugeridos": [
      "Z51.5"
    ],
    "nivel_referencia_sugerido": "Medicina Familiar / II nivel según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Documentos al día y adscripción correcta.\nDiagnóstico claramente definido por la especialidad correspondiente.\nFracaso del manejo farmacológico y no farmacológico disponible por el médico tratante.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma y función renal menor a 6 meses",
    "gabinete_requerido": "Resultados de estudios diagnósticos que sustenten la etiología: RX, TAC, RMN, velocidad de conducción nerviosa, US, etc.",
    "requisitos_expediente": "Letra legible\nDiagnóstico definido\nAdscripción al centro correspondiente",
    "manejo_previo": "Nombre\nDosis\nTiempo de uso\nAdherencia terapéutica\nEfectos secundarios o adversos\nContraindicaciones\nJustificación del fallo terapéutico",
    "pasos_previos": "Acreditar fracaso de terapias farmacológicas y no farmacológicas disponibles.",
    "no_corresponde_o_destino_alterno": "Continuar manejo por médico tratante o especialidad de origen hasta cumplir criterios.",
    "observaciones": "Referencia por especialista en medicina paliativa o médico tratante de enfermedad dolorosa crónica cuando cumpla criterios. Fuente: Consolidado Cuidados Paliativos CCSS.",
    "alertas": [],
    "fuente": [
      "Referencia por especialista en medicina paliativa o médico tratante de enfermedad dolorosa crónica cuando cumpla criterios. Fuente: Consolidado Cuidados Paliativos CCSS.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "paliativos-enfermedad-oncologica",
    "especialidad": "Medicina Paliativa y Control del Dolor",
    "condicion": "Paciente con enfermedad oncológica",
    "grupo_etario": "grupo: Oncológicos según condición clínica",
    "prioridad": "Consulta externa con prioridad",
    "cie10_sugeridos": [
      "Z51.5"
    ],
    "nivel_referencia_sugerido": "III nivel / alta complejidad",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Diagnóstico histológico confirmado o diagnóstico clínico cuando no será estudiado por mala condición clínica.\nEstadiaje clínico.\nIntención de tratamiento curativo o paliativo.",
    "signos_alarma_urgencias": "Necesidad de procedimiento intervencionista según especialista",
    "examenes_laboratorio": "Hemograma completo\nPruebas de coagulación\nPruebas de función renal\nPFH",
    "gabinete_requerido": "Estudios que confirmen estadiaje clínico",
    "requisitos_expediente": "ECOG\nPlan de tratamiento oncológico\nDefinir si el paciente conoce su diagnóstico y pronóstico",
    "manejo_previo": "Plan oncológico: cirugía, radioterapia o quimioterapia",
    "pasos_previos": "Completar estadiaje y definir intención terapéutica.",
    "no_corresponde_o_destino_alterno": "Oncología médica, quirúrgica, ginecología oncológica, radioterapia o medicina paliativa según condición y red.",
    "observaciones": "Todo paciente con patología oncológica puede ser atendido en unidad de control del dolor y cuidados paliativos. Fuente: Consolidado Cuidados Paliativos CCSS.",
    "alertas": [],
    "fuente": [
      "Todo paciente con patología oncológica puede ser atendido en unidad de control del dolor y cuidados paliativos. Fuente: Consolidado Cuidados Paliativos CCSS.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "lumbar_trastorno_disco_mielopatia",
    "especialidad": "Neurocirugía / Ortopedia",
    "condicion": "Trastorno de discos intervertebrales lumbares con mielopatía",
    "grupo_etario": "Sin límite de edad",
    "prioridad": "Prioridad 2",
    "cie10_sugeridos": [
      "G83.4"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Trastorno discal lumbar con mielopatía y correlación clínica.",
    "signos_alarma_urgencias": "Déficit progresivo, cauda equina, síntomas discapacitantes, trauma, infección o neoplasia.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Perfilograma; Rx cefalocaudal AP/lateral/oblicuas; dinámicas.",
    "requisitos_expediente": "Examen físico con exploración neurológica completa.",
    "manejo_previo": "",
    "pasos_previos": "Manejo analgésico y educación si no hay urgencia.",
    "no_corresponde_o_destino_alterno": "Emergencias si cauda equina o déficit progresivo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Patología lumbar CCSS 2024-2028",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "cefalalgia_manejo_referencia_neurologia",
    "especialidad": "Neurología",
    "condicion": "Cefalea",
    "grupo_etario": "Adultos/adolescentes según lineamiento",
    "prioridad": "Según signos de alarma",
    "cie10_sugeridos": [
      "R51"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Referencia si no corresponde a patología manejable en I nivel, presenta alarma o requiere abordaje especializado.",
    "signos_alarma_urgencias": "Alteración conciencia, déficit focal, convulsiones, fiebre/rigidez nuca, inicio súbito severo, signos meníngeos, sospecha ECV.",
    "examenes_laboratorio": "Según sospecha secundaria.",
    "gabinete_requerido": "Según signos de alarma.",
    "requisitos_expediente": "Características, evolución, examen neurológico, comorbilidades, tratamiento y respuesta.",
    "manejo_previo": "",
    "pasos_previos": "Manejo de cefaleas primarias en I nivel si no hay alarma.",
    "no_corresponde_o_destino_alterno": "Emergencias si alarma; ORL solo si patología ORL base.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Lineamiento cefaleas Neurología CCSS",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "neurologia-cefalea-general-2022",
    "especialidad": "Neurología",
    "condicion": "Cefaleas en I y II nivel",
    "grupo_etario": "grupo: Todas según abordaje clínico",
    "prioridad": "Según severidad y estado clínico",
    "cie10_sugeridos": [
      "R51"
    ],
    "nivel_referencia_sugerido": "III nivel / alta complejidad",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Cuando la cefalea no sea resoluble en el primer nivel o exista duda diagnóstica/terapéutica que amerite evaluación neurológica.",
    "signos_alarma_urgencias": "Compromiso hemodinámico, síntomas severos o necesidad de III nivel según estado clínico",
    "examenes_laboratorio": "Según criterio clínico y comorbilidades",
    "gabinete_requerido": "Según algoritmo y necesidad diagnóstica",
    "requisitos_expediente": "Comorbilidades\nEstado hemodinámico\nSíntomas\nTolerancia\nDiagnóstico presuntivo",
    "manejo_previo": "Registrar manejo estandarizado realizado en primer nivel.",
    "pasos_previos": "Aplicar estandarización de atención de cefalea en primer nivel.\nDefinir si el caso corresponde a II o III nivel según estado clínico.",
    "no_corresponde_o_destino_alterno": "Continuidad en primer nivel si es resoluble; III nivel si la condición clínica lo requiere.",
    "observaciones": "Fuente: LT.GM.DDSS.AAIP.140522.",
    "alertas": [],
    "fuente": [
      "Fuente: LT.GM.DDSS.AAIP.140522.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "nut_2025_cancer",
    "especialidad": "Nutrición",
    "condicion": "Cáncer y tratamiento oncológico/paliativo",
    "grupo_etario": "Adultos",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "C00-D49",
      "Z51.5"
    ],
    "nivel_referencia_sugerido": "Nutrición según nivel donde mantiene control oncológico, dolor o paliativo",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nPaciente en control en Clínica del Dolor de Área de Salud tipo 3 que cuente con esta especialidad, con o sin terapia oncológica.\n\nII Y III NIVEL:\nControl y seguimiento en Oncología Médica, Oncología Quirúrgica, Unidades Hemato-oncológicas, Medicina Paliativa u otros servicios en el nivel de atención.\n\nIII NIVEL ESPECÍFICO:\nTratamiento en Unidad de quimioterapia y radioterapia: solamente III nivel.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Hemograma, albúmina/proteínas si aplica, función renal/hepática según tratamiento.",
    "gabinete_requerido": "Según patología oncológica.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar diagnóstico oncológico, servicio tratante, tratamiento actual, síntomas nutricionales, pérdida de peso y objetivo nutricional.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta diagnóstico oncológico/servicio tratante",
      "Falta pérdida de peso o evaluación nutricional",
      "Quimioterapia/radioterapia corresponde III nivel"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_desnutricion_perdida_peso",
    "especialidad": "Nutrición",
    "condicion": "Desnutrición, riesgo nutricional y pérdida de peso involuntaria",
    "grupo_etario": "Adultos",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "E46",
      "R63.4"
    ],
    "nivel_referencia_sugerido": "Nutrición I nivel si control local; Nutrición II/III si patología compleja en control especializado",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nRiesgo nutricional, desnutrición, con o sin pérdida de peso involuntaria, en control en el establecimiento de salud.\n\nII Y III NIVEL:\nRiesgo nutricional, desnutrición, con o sin pérdida de peso involuntaria y patologías asociadas: cáncer, disfagia, trastornos endocrinos, cirugía del tracto gastrointestinal, alimentación enteral, enfermedades respiratorias, pérdida completa de piezas dentales, discapacidad física, mental o deformidad, trastornos de alimentación, entre otras, en control en el establecimiento de salud.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Hemograma, albúmina/proteínas si aplica, electrolitos, función renal/hepática según condición.",
    "gabinete_requerido": "Según causa de pérdida de peso/desnutrición.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar peso previo, peso actual, porcentaje de pérdida, diagnóstico, causa probable, comorbilidades y evolución.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta peso previo/actual",
      "Falta porcentaje de pérdida de peso",
      "Valorar causa orgánica y nivel de control"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_dm",
    "especialidad": "Nutrición",
    "condicion": "Diabetes mellitus y comorbilidades cardiometabólicas",
    "grupo_etario": "Adultos",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "E10",
      "E11",
      "E13"
    ],
    "nivel_referencia_sugerido": "Nutrición I nivel para DM2/PINEC; Nutrición II/III si DM compleja en control especializado",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nDM2 que requiere cambios en estilo de vida. DM2 con patologías asociadas: HTA, DLP, obesidad y SM. DM atendida mediante metodología PINEC.\n\nII Y III NIVEL:\nDM1 y DM2 con patologías asociadas: HTA, DLP con triglicéridos >1000 mg/dl, sobrepeso u obesidad I, II y III, SM, cardiopatías, enfermedad cerebrovascular y enfermedad renal con o sin terapia de reemplazo, con control en el nivel de atención.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "HbA1c, glicemia, perfil lipídico, función renal, proteinuria si aplica.",
    "gabinete_requerido": "Según complicaciones cardiovasculares o renales.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar tipo de DM, HbA1c, tratamiento, comorbilidades, complicaciones y nivel de control.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta HbA1c",
      "DM con ER/ECV/cardiopatía puede corresponder a II/III",
      "Nutrición no sustituye manejo médico de descompensación aguda"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_dislipidemias",
    "especialidad": "Nutrición",
    "condicion": "Dislipidemia, hipertrigliceridemia e hipercolesterolemia",
    "grupo_etario": "Adultos",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "E78.5",
      "E78.0",
      "E78.1"
    ],
    "nivel_referencia_sugerido": "Nutrición I nivel para cambios de estilo de vida; Nutrición II/III si muy alto riesgo o control especializado",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nDLP que requiere cambios en estilo de vida. Obesidad I y II con DM2, DLP, SM, intolerancias alimentarias o TGI. DM2 con HTA, DLP, obesidad o SM. Obesidad III con DM2, DLP, SM, intolerancias alimentarias o TGI, con valoración por médico especialista y necesidad de pérdida de peso para cirugía u otro procedimiento.\n\nII Y III NIVEL:\nPersonas con dislipidemia atendidas en II/III: muy alto riesgo cardiovascular por antecedente de evento cardiovascular o cerebrovascular con factores de riesgo adicionales no controlados; sospecha de hipercolesterolemia familiar heterocigota con LDL >190 mg/dl; antecedente de pancreatitis secundaria a hipertrigliceridemia.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Perfil lipídico completo, glicemia/HbA1c si aplica, función hepática/renal según tratamiento.",
    "gabinete_requerido": "Según complicaciones cardiovasculares.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar LDL, triglicéridos, comorbilidades, riesgo cardiovascular, antecedentes de ECV/pancreatitis y nivel de control médico.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta perfil lipídico",
      "LDL >190 mg/dl sugiere alto riesgo",
      "Antecedente de pancreatitis por hipertrigliceridemia requiere control especializado"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_embarazo",
    "especialidad": "Nutrición",
    "condicion": "Embarazo con riesgo nutricional o comorbilidad",
    "grupo_etario": "Mujer embarazada / adolescente embarazada",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "O09",
      "O24",
      "O13",
      "E66.0",
      "E46"
    ],
    "nivel_referencia_sugerido": "Nutrición según nivel donde mantiene control prenatal",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nMujer embarazada con obesidad, HTA y/o prediabetes o DM2 en control prenatal en I nivel. Mujer embarazada con desnutrición o ganancia insuficiente de peso en control prenatal en I nivel.\n\nII Y III NIVEL:\nMujer adolescente embarazada temprana en control prenatal en II/III. Mujer embarazada en control prenatal en II/III. Mujer embarazada con DM1, DM2 o DMG en control prenatal en el nivel correspondiente. Mujer embarazada con preeclampsia en control prenatal en el nivel correspondiente. Mujer embarazada con desnutrición o ganancia insuficiente en control prenatal en el nivel correspondiente.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Glicemia, HbA1c o pruebas según control prenatal, hemograma y bioquímica pertinente.",
    "gabinete_requerido": "Según control prenatal.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar edad gestacional, peso pregestacional si disponible, peso actual, IMC, ganancia ponderal, comorbilidades y nivel de control prenatal.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta edad gestacional",
      "Falta ganancia ponderal",
      "Definir nivel de control prenatal"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_enfermedad_renal",
    "especialidad": "Nutrición",
    "condicion": "Enfermedad renal",
    "grupo_etario": "Adultos",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "N18"
    ],
    "nivel_referencia_sugerido": "Nutrición según estadio y nivel de control",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nEstadio 1, 2 y 3 en control en PINEC y aquellos con seguimiento en el establecimiento de salud. Estadio 4 y 5 que asisten a un Área de Salud tipo 3 donde cuentan con unidades de terapia de reemplazo.\n\nII Y III NIVEL:\nEstadio 3 en control con el equipo de Nefrología del establecimiento. Estadio 4 y 5.\n\nIII NIVEL ESPECÍFICO:\nTrasplante renal: solamente en III nivel.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Creatinina, TFG, electrolitos, proteinuria/albuminuria, calcio/fósforo y hemograma según caso.",
    "gabinete_requerido": "Según Nefrología o programa renal.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar estadio ERC, TFG, creatinina, modalidad de terapia de reemplazo si aplica, trasplante y control nefrológico.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta TFG/creatinina",
      "Definir estadio de ERC",
      "Trasplante renal corresponde III nivel"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_hepatobiliar_pancreas",
    "especialidad": "Nutrición",
    "condicion": "Enfermedades de hígado, páncreas, vesícula y vías biliares",
    "grupo_etario": "Adultos",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "K76.0",
      "K74",
      "K85",
      "K86",
      "K80",
      "K81",
      "K83"
    ],
    "nivel_referencia_sugerido": "Nutrición según patología y nivel donde mantiene control",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nEsteatosis hepática. Colecistitis aguda y crónica, colangitis, colelitiasis. En Área de Salud tipo 3: pancreatitis aguda y crónica, tumores hepáticos malignos, enfermedad de Wilson, insuficiencia hepática y cirrosis.\n\nII Y III NIVEL:\nCualquiera de las siguientes patologías en control en II/III: esteatosis hepática; enfermedad de Wilson; insuficiencia hepática; cirrosis; tumores hepáticos malignos; pancreatitis aguda y crónica; tumores pancreáticos malignos; colecistitis aguda/crónica; colangitis; colelitiasis; tumores malignos de vesícula biliar y vía biliar.\n\nIII NIVEL ESPECÍFICO:\nTrasplante de hígado: solamente III nivel.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "PFH, bilirrubinas, albúmina, INR si aplica, perfil metabólico y función renal.",
    "gabinete_requerido": "US, TAC, RM u otro según servicio tratante.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar diagnóstico hepatobiliar/pancreático, nivel de control, laboratorios, imagen y tratamiento actual.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta PFH/bilirrubinas",
      "Definir si mantiene control en I, II o III nivel",
      "Trasplante hepático corresponde III nivel"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_hta",
    "especialidad": "Nutrición",
    "condicion": "Hipertensión arterial con requerimiento de intervención nutricional",
    "grupo_etario": "Adultos",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "I10",
      "I15"
    ],
    "nivel_referencia_sugerido": "Nutrición I nivel si HTA manejada en I nivel; Nutrición II/III si HTA compleja en control especializado",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nHTA que requiere cambios en estilo de vida. HTA con o sin comorbilidades asociadas: DM2, obesidad, DLP o SM.\n\nII Y III NIVEL:\nHTA con diagnóstico de HTA resistente, HTA secundaria, cardiopatía isquémica, cardiopatía congénita, trastornos del ritmo, insuficiencia cardíaca, enfermedad cerebrovascular, proteinuria confirmada ≥1000 mg/24h, DM con proteinuria >500 mg/24h pese a control adecuado de PA, o HTA con enfermedad renal estadio 4 o 5.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Función renal, electrolitos, proteinuria si aplica, perfil lipídico, glicemia/HbA1c según comorbilidad.",
    "gabinete_requerido": "Según valoración médica.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar cifras de PA, comorbilidades, proteinuria si aplica, daño órgano blanco, tratamiento y nivel de control médico.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta presión arterial registrada",
      "HTA resistente/secundaria requiere control médico especializado además de Nutrición",
      "Proteinuria o ERC avanzada orienta a II/III"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_maltrato_negligencia",
    "especialidad": "Nutrición",
    "condicion": "Malnutrición en menor de edad con sospecha de maltrato o negligencia",
    "grupo_etario": "Persona menor de edad",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "T74.8",
      "E46"
    ],
    "nivel_referencia_sugerido": "Ruta de violencia/protección y servicios de apoyo; Nutrición según condición clínica",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nSi menor con malnutrición no presenta evolución clínica satisfactoria en las últimas 3 atenciones y existe sospecha de negligencia, maltrato, abuso o violencia, documentar en SIES, usar diagnóstico T74.8 para generación de VE-01, y elaborar referencias a Trabajo Social, Psicología, Enfermería en Salud Mental, comisiones locales, CEINNAA, PANI y Ministerio Público según canales institucionales.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Según condición nutricional y clínica.",
    "gabinete_requerido": "Según valoración médica.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar evolución de últimas 3 atenciones, sospecha fundamentada, diagnóstico T74.8, notificación y referencias internas/externas.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. Las denuncias externas no se entregan a la persona usuaria; se gestionan por canales interinstitucionales.",
    "alertas": [
      "Usar CIE-10 T74.8",
      "Generar VE-01",
      "No entregar denuncias externas a la persona usuaria"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_menores_12",
    "especialidad": "Nutrición",
    "condicion": "Niños menores de 12 años con criterios de referencia a Nutrición",
    "grupo_etario": "Niños menores de 12 años",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "E46",
      "E66.0",
      "D50.9",
      "E78.5",
      "R62.5",
      "F84",
      "G80",
      "K59.0",
      "K90.0"
    ],
    "nivel_referencia_sugerido": "Nutrición I, II o III según disponibilidad de nutricionista, control actual y complejidad pediátrica",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nDesnutrición sin complicaciones médicas que comprometan la vida. ENT, sobrepeso u obesidad, desnutrición leve y moderada, falla para progresar. Intolerancia a carbohidratos sin DM confirmada o glicemia 100-125 mg/dl. Usuario con sonda con licuados artesanales. PCI que se alimenta vía oral. TEA con problemas nutricionales detectados. Gastritis/estreñimiento. Sialorrea leve o moderada. Enfermedad celíaca. Anemia ferropénica. DLP en >2 años con riesgo cardiovascular y LDL ≥130 mg/dl y/o TG ≥100 mg/dl en menores de 10 años o ≥130 mg/dl en 10 a 13 años. PA elevada/HTA que requiere cambios de estilo de vida. Alimentación complementaria con estado nutricional inadecuado por pérdida o ganancia excesiva. Riesgo del desarrollo con disfagia, aversión sensorial, pica o rumiación acompañados de malnutrición.\n\nII Y III NIVEL:\nCriterios del I nivel cuando no hay nutricionista o mantiene control en II nivel. Desnutrición atendida en Nutrición según organización de red. TEA en seguimiento con Pediatría o en hospitales regionales con Clínica de Neurodesarrollo y Comportamiento. PCI vía oral o sonda con licuados artesanales y problemas para ingesta adecuada, mala ganancia de peso, criterios de desnutrición, disfunción motora oral, RGE complicado, traqueostomía con sospecha de aspiración o salida de alimentos/secreciones durante ingesta. Sialorrea moderada a severa.\n\nIII NIVEL ESPECÍFICO:\nCriterios I/II en control de III nivel. DM confirmada. PCI que no se alimenta vía oral ni licuados artesanales y presenta condiciones del II nivel. Alergia alimentaria múltiple referida por Alergología. Programas de nefrología, fibrosis quística, enfermedades metabólicas, dieta cetogénica, neurología, neuromuscular, neuromotora y obesidad con complicaciones, disfunción motora oral, oxígeno dependiente, cardiopatía difícil manejo con/sin cirugía resuelta. Hepatopatías, atresias biliares/esofágicas. Trasplantes renal, médula, corazón, hígado e intestino. Desnutrición proteico-calórica, bajo peso con causa orgánica, encefalopatía crónica no progresiva. TEA cuando se agotó capacidad resolutiva de I/II.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Según condición: hemograma, perfil lipídico, glicemia, bioquímica nutricional y estudios pediátricos indicados.",
    "gabinete_requerido": "Según PCI, disfagia, cardiopatía, hepatopatía, nefrología, neurodesarrollo u otra condición.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar edad, peso, talla, indicadores antropométricos pediátricos, diagnóstico, alimentación, comorbilidades, laboratorios y nivel de control.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Falta antropometría pediátrica",
      "Definir si hay nutricionista en I nivel",
      "TCA <17 años al HNN debe dirigirse primero a Pediatría, no directamente a Nutrición"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_obesidad",
    "especialidad": "Nutrición",
    "condicion": "Obesidad grado I, II y III",
    "grupo_etario": "Adultos",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "E66.0",
      "E66.9",
      "E66.8"
    ],
    "nivel_referencia_sugerido": "Nutrición I nivel si cuenta con recurso; Nutrición II/III si no hay nutricionista en I nivel o mantiene control médico en II/III",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nObesidad grado I, II y III con o sin comorbilidades: DM2, DLP o SM; atención mediante PINEC o consulta individual. Obesidad grado III candidata a cirugía bariátrica debe participar en PINEC. Obesidad que requiere alcanzar peso meta para ingresar a Unidad de Medicina Reproductiva de Alta Complejidad si mantiene control en I nivel.\n\nII Y III NIVEL:\nObesidad grado I, II y III con o sin comorbilidades cuando no cuenta con nutricionista en I nivel y continúa control médico en II/III. Obesidad grado III candidata a cirugía bariátrica con requisito PINEC cuando no cuenta con nutricionista en I nivel y continúa control en II/III. Obesidad que requiere peso meta para Medicina Reproductiva si está en control en II nivel. Obesidad en control de Unidad de Medicina Reproductiva de Alta Complejidad en III nivel.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Perfil lipídico, glicemia, HbA1c si DM o prediabetes, función renal/hepática según comorbilidad.",
    "gabinete_requerido": "Según ruta bariátrica o medicina reproductiva.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar peso, talla, IMC, grado de obesidad, comorbilidades, participación en PINEC si aplica y objetivo terapéutico.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Codificar obesidad grado I como E66.0",
      "Codificar obesidad grado II como E66.9",
      "Codificar obesidad grado III como E66.8",
      "PINEC requerido si candidato a cirugía bariátrica"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_hnn",
    "especialidad": "Nutrición",
    "condicion": "Referencia a Nutrición del Hospital Nacional de Niños",
    "grupo_etario": "Niños, niñas y adolescentes",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "E46",
      "F50",
      "Z93.1",
      "K90.9"
    ],
    "nivel_referencia_sugerido": "III nivel / HNN según criterio especializado; TCA <17 años primero a Pediatría",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "II Y III NIVEL:\nToda referencia al HNN debe incluir motivo, diagnóstico médico, datos antropométricos, bioquímicos, dietéticos y clínicos, síntesis de evolución y justificación detallada de necesidad de hospital especializado. Si la emite Nutrición, debe incluir intervención realizada, resultados y justificación. No referir al Servicio de Nutrición del HNN para solicitar fórmula, será rechazada. Soporte nutricional HNN se canaliza inicialmente al médico tratante/Pediatría. Criterios de soporte HNN: fallo intestinal, sonda yeyunal en bomba, atresia de esófago con compromiso nutricional, enteropatía perdedora de proteína por alergia a proteína de leche de vaca. TCA <17 años debe dirigirse primero a Pediatría, con valoración médica/psiquiátrica, laboratorios, ECG y estado hemodinámico.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Según caso; TCA requiere estudios previos, laboratorio y ECG.",
    "gabinete_requerido": "Según condición especializada.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Justificación detallada, antropometría, bioquímica, dietética, clínica, evolución, intervención previa y resultados si aplica.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "No usar HNN para solicitar fórmula",
      "TCA <17 años: primero Pediatría",
      "Debe justificar necesidad de hospital especializado"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_requisitos_generales",
    "especialidad": "Nutrición",
    "condicion": "Requisitos generales para referencia a Consulta Externa de Nutrición",
    "grupo_etario": "Todas las edades",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "Z71.3"
    ],
    "nivel_referencia_sugerido": "Nutrición según adscripción, nivel de control y disponibilidad de recurso",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nToda referencia debe contener motivo de referencia, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Si el paciente está en control de Nutrición en EDUS en los últimos 3 años no requiere nueva referencia por el mismo diagnóstico, salvo nuevo diagnóstico o interrupción por ausentismo injustificado.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Según patología.",
    "gabinete_requerido": "Según patología.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Debe verificarse adscripción, completitud, criterio de pertinencia y si corresponde al servicio. Referencia incompleta se devuelve para corrección.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. ",
    "alertas": [
      "Referencia incompleta puede devolverse",
      "Verificar control nutricional en EDUS en últimos 3 años",
      "No duplicar atención por el mismo diagnóstico"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "nut_2025_soporte_nutricional",
    "especialidad": "Nutrición",
    "condicion": "Soporte nutricional y suplementación",
    "grupo_etario": "Mayores de 13 años y población según comité local",
    "prioridad": "Consulta externa de Nutrición según nivel de atención y red de servicios",
    "cie10_sugeridos": [
      "Z71.3",
      "E46",
      "Z93.1"
    ],
    "nivel_referencia_sugerido": "Valoración por Nutrición y eventual comité/servicio de soporte nutricional según criterio",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Corresponde a Nutrición en I nivel si la persona mantiene control en I nivel y existe recurso de Nutrición disponible.",
        "decision": "Nutrición I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Corresponde a Nutrición en II/III nivel si la persona mantiene control en ese nivel, no hay nutricionista en I nivel o existe condición de mayor complejidad.",
        "decision": "Nutrición II/III nivel"
      },
      {
        "nivel": "Gris",
        "criterio": "Si hay inestabilidad clínica o condición aguda, no es criterio de referencia nutricional ordinaria.",
        "decision": "Valorar por ruta médica correspondiente; Nutrición posterior según estabilidad"
      }
    ],
    "criterios_referencia": "I NIVEL:\nEl paciente debe ser valorado por Nutrición para determinar si requiere suplementación y seguimiento. Inclusión: condición nutricional vulnerable previamente evaluada por Nutrición que no mejora tras intervención dietoterapéutica en 3-4 meses; casos nuevos con sonda, gastrostomía o PEG cuya dieta artesanal es insuficiente; suplementación con fórmula polimérica estándar referida de II/III; ileostomía de alto gasto, fístulas enterocutáneas o síndrome de intestino corto.\n\nII Y III NIVEL:\nAplica según referencia de II/III o coordinación con soporte nutricional correspondiente.",
    "signos_alarma_urgencias": "En Nutrición, los cuadros agudos o inestables no se clasifican como referencia nutricional de emergencia. Si existe descompensación, compromiso vital, inestabilidad hemodinámica, emergencia obstétrica, pancreatitis aguda, urgencia renal, dificultad respiratoria u otra condición aguda, corresponde valoración por ruta médica/servicio tratante. Nutrición se activa posteriormente según estabilidad y nivel de control.",
    "examenes_laboratorio": "Electrolitos, renal, hepática, hemograma, albúmina/proteínas si aplica.",
    "gabinete_requerido": "Según vía de alimentación y complicaciones.",
    "requisitos_expediente": "Toda referencia debe incluir motivo, edad, diagnóstico, datos antropométricos, bioquímicos, clínicos, síntesis de evolución, tratamiento establecido y recomendaciones. Registrar valoración nutricional objetiva, intervención realizada, resultados y motivo de solicitud.",
    "manejo_previo": "Intervención inicial, educación nutricional y manejo del equipo tratante según capacidad resolutiva. Verificar si existe control nutricional en EDUS en los últimos tres años por el mismo diagnóstico.",
    "pasos_previos": "Validar adscripción, nivel donde mantiene control, disponibilidad de nutricionista, completitud de referencia y criterio de pertinencia.",
    "no_corresponde_o_destino_alterno": "No corresponde enviar como referencia ordinaria a Nutrición si está incompleta, no corresponde por adscripción, no cumple criterios, ya está en control nutricional en últimos tres años por el mismo diagnóstico, o el motivo real es una condición médica aguda que requiere ruta médica.",
    "observaciones": "Validación v6: Nutrición no utiliza ruta 'Emergencias' como decisión de referencia. Las alertas de condiciones agudas son advertencias de seguridad clínica y no criterios de referencia nutricional ordinaria. Condición de riesgo social aislada no es indicación para suplementación.",
    "alertas": [
      "No solicitar suplemento sin valoración nutricional",
      "Documentar intervención dietoterapéutica 3-4 meses si aplica",
      "Situación social sola no es indicación de suplementación"
    ],
    "fuente": [
      "L.GM.DDSS.ARSDT-CNN-01092025. Lineamiento de referencia y contrarreferencia a los Servicios de Consulta Externa de Nutrición en los establecimientos de salud de la CCSS. Vigencia 2025-2029."
    ],
    "clasificacion_motor": "consulta_externa_nutricion",
    "nota_validacion": "Nutrición se maneja como especialidad de consulta externa por nivel I, II o III. No clasifica casos como Emergencias; si hay inestabilidad, se emite alerta de seguridad para ruta médica correspondiente."
  },
  {
    "id": "oftalmo_diabetes_fondo_ojo",
    "especialidad": "Oftalmología",
    "condicion": "Diabetes mellitus y fondo de ojo",
    "grupo_etario": "DM1, DM2, MODY",
    "prioridad": "Tamizaje programado / prioridad si pérdida visual",
    "cie10_sugeridos": [
      "E11",
      "H54"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "DM1: cámara no midriática antes del quinto año del diagnóstico. DM2/MODY: en primer año o al detectarse. Con pérdida visual: fondo de ojo por oftalmólogo.",
    "signos_alarma_urgencias": "Cambio abrupto de visión = pérdida visual aguda.",
    "examenes_laboratorio": "Datos metabólicos si disponibles.",
    "gabinete_requerido": "Cámara no midriática/fondo de ojo.",
    "requisitos_expediente": "Agudeza visual, tiempo desde diagnóstico, historia de pérdida visual.",
    "manejo_previo": "",
    "pasos_previos": "No duplicar si ya está en control salvo cambio abrupto.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Oftalmología HCN 2024",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "oftalmo_estrabismo",
    "especialidad": "Oftalmología",
    "condicion": "Estrabismo",
    "grupo_etario": "Niños >4 meses y adultos",
    "prioridad": "Consulta externa; prioridad según severidad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Cualquier estrabismo en niño >4 meses; adulto cuando se detecte con historia asociada.",
    "signos_alarma_urgencias": "Inicio agudo con síntomas neurológicos requiere urgencia según clínica.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Reflejo rojo en niños; historia de desviación; agudeza visual si posible.",
    "manejo_previo": "",
    "pasos_previos": "Documentar inicio y evolución.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Oftalmología HCN 2024",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "oftalmo-pterigion",
    "especialidad": "Oftalmología",
    "condicion": "Pterigión",
    "grupo_etario": "grupo: Adultos",
    "prioridad": "Electiva",
    "cie10_sugeridos": [
      "H11.0"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Pterigión con invasión corneal mayor a 2 mm en paciente que desea valoración quirúrgica.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Agudeza visual",
    "requisitos_expediente": "Agudeza visual\nTiempo de evolución\nSíntomas actuales\nDeseo del paciente de operarse",
    "manejo_previo": "Lágrimas artificiales 1 gota de 4 a 6 veces al día\nProtección solar",
    "pasos_previos": "Confirmar si el paciente desea cirugía.\nManejar en primer nivel si no desea cirugía.",
    "no_corresponde_o_destino_alterno": "Continuar manejo en primer nivel si no desea cirugía.",
    "observaciones": "Fuente: Oftalmología HCN.",
    "alertas": [],
    "fuente": [
      "Fuente: Oftalmología HCN.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "oftalmo_perdida_visual_subita",
    "especialidad": "Oftalmología",
    "condicion": "Pérdida súbita de agudeza visual",
    "grupo_etario": "Todas las edades",
    "prioridad": "Urgencias; primeras 48 horas",
    "cie10_sugeridos": [
      "H40"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Toda pérdida súbita confirmada por agudeza visual debe valorarse en primeras 48 horas.",
    "signos_alarma_urgencias": "Pérdida súbita, dolor ocular, ojo rojo con baja visual, uveítis o glaucoma agudo.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Agudeza visual actual, tiempo de evolución, historia verificada.",
    "manejo_previo": "",
    "pasos_previos": "Confirmar con toma de agudeza visual.",
    "no_corresponde_o_destino_alterno": "Emergencias para interconsulta.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Oftalmología HCN 2024",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "oftalmo_general",
    "especialidad": "Oftalmología",
    "condicion": "Referencia general a Oftalmología",
    "grupo_etario": "Todas las edades según patología",
    "prioridad": "Según patología y agudeza visual",
    "cie10_sugeridos": [
      "H40",
      "H54"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuando el cuadro cumpla criterios oftalmológicos y la referencia contenga información mínima completa.",
    "signos_alarma_urgencias": "Pérdida súbita visual; glaucoma agudo; trauma ocular con sospecha de perforación.",
    "examenes_laboratorio": "Según condición específica.",
    "gabinete_requerido": "Agudeza visual obligatoria; reflejo rojo en menores cuando aplique.",
    "requisitos_expediente": "Agudeza visual; historia familiar de padecimientos oculares; antecedentes personales; antecedentes quirúrgicos; tiempo de evolución; síntomas oculares y visuales.",
    "manejo_previo": "",
    "pasos_previos": "Tomar agudeza visual; evitar referencias duplicadas si ya tiene control; canalizar primero a Optometría los errores refractivos y presbicia cuando corresponda.",
    "no_corresponde_o_destino_alterno": "Optometría para defectos refractivos sin criterio oftalmológico inicial; Emergencias para pérdida visual súbita o trauma perforante.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Protocolo Oftalmología HCN",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "oftalmo-referencia-general-hcn",
    "especialidad": "Oftalmología",
    "condicion": "Referencia general al Servicio de Oftalmología del Hospital Ciudad Neily",
    "grupo_etario": "grupo: Todas las edades según patología",
    "prioridad": "Según patología y agudeza visual",
    "cie10_sugeridos": [
      "H40",
      "H54"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuando el cuadro cumpla criterios específicos oftalmológicos y la referencia contenga información mínima completa.",
    "signos_alarma_urgencias": "Pérdida súbita visual confirmada por toma de agudeza visual\nGlaucoma agudo\nTrauma ocular con sospecha de perforación ocular",
    "examenes_laboratorio": "Según condición específica",
    "gabinete_requerido": "Agudeza visual obligatoria\nReflejo rojo en menores cuando aplique",
    "requisitos_expediente": "Agudeza visual\nHistoria familiar de padecimientos oculares importantes\nAntecedentes personales patológicos\nAntecedentes quirúrgicos oculares previos\nTiempo de evolución\nSíntomas oculares y visuales",
    "manejo_previo": "Registrar manejo previo cuando corresponda.",
    "pasos_previos": "Tomar agudeza visual antes de referir.\nEvitar referencias duplicadas si el paciente ya tiene control en oftalmología, salvo cambio abrupto de visión.\nCanalizar primero a Optometría los defectos refractivos y presbicia cuando corresponda.",
    "no_corresponde_o_destino_alterno": "Optometría en presbicia, miopía, hipermetropía y astigmatismo sin criterio oftalmológico inicial; Emergencias ante pérdida visual súbita o trauma ocular perforante.",
    "observaciones": "Fuente: Protocolo Oftalmología HCN.",
    "alertas": [],
    "fuente": [
      "Fuente: Protocolo Oftalmología HCN.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "oftalmo_requisitos_generales",
    "especialidad": "Oftalmología",
    "condicion": "Requisitos generales para referencia a Oftalmología",
    "grupo_etario": "Todas las edades",
    "prioridad": "Según patología",
    "cie10_sugeridos": [
      "H40",
      "H54"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Toda referencia debe incluir información mínima para tamizaje y prioridad.",
    "signos_alarma_urgencias": "Pérdida visual súbita, ojo rojo doloroso con pérdida visual, glaucoma agudo, trauma/perforación.",
    "examenes_laboratorio": "Según condición.",
    "gabinete_requerido": "Según condición; reflejo rojo cuando corresponda.",
    "requisitos_expediente": "Agudeza visual obligatoria; antecedentes familiares oculares; APP; cirugía ocular previa; tiempo de evolución; velocidad de pérdida visual; síntomas.",
    "manejo_previo": "",
    "pasos_previos": "Verificar historia y evitar referencias incompletas/duplicadas.",
    "no_corresponde_o_destino_alterno": "Optometría para presbicia y defectos refractivos primarios.",
    "observaciones": "Referencias incompletas pueden devolverse.",
    "alertas": [],
    "fuente": [
      "Oftalmología HCN 2024",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "oftalmo_glaucoma_sospecha",
    "especialidad": "Oftalmología",
    "condicion": "Sospecha de glaucoma",
    "grupo_etario": "Mayores de 40 años",
    "prioridad": "Consulta externa",
    "cie10_sugeridos": [
      "H40",
      "H54"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Mayores de 40 años con familiar de primer/segundo grado con glaucoma confirmado por oftalmólogo.",
    "signos_alarma_urgencias": "Glaucoma agudo: ojo rojo, dolor, vómito, pupila media poco reactiva y pérdida visual súbita.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Agudeza visual, familiar afectado y corroboración del diagnóstico.",
    "manejo_previo": "",
    "pasos_previos": "Evitar referencias por antecedentes dudosos.",
    "no_corresponde_o_destino_alterno": "Emergencias si glaucoma agudo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Oftalmología HCN 2024",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "lumbar_radiculopatia_espondilosis",
    "especialidad": "Ortopedia",
    "condicion": "Radiculopatía con espondilosis",
    "grupo_etario": "Sin límite de edad",
    "prioridad": "Prioridad 2",
    "cie10_sugeridos": [
      "E66",
      "G83.4"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Radiculopatía asociada a espondilosis con correlación clínica. No referir solo por hallazgos de gabinete.",
    "signos_alarma_urgencias": "Banderas rojas: déficit focal/extenso, progresión, infección, cáncer, fractura, cauda equina.",
    "examenes_laboratorio": "Marcadores inflamatorios y APE en hombre >60 o banderas rojas.",
    "gabinete_requerido": "Perfilograma; Rx AP/lateral/oblicuas; dinámicas.",
    "requisitos_expediente": "Examen físico; descartar patología ginecológica/urológica según síntomas.",
    "manejo_previo": "",
    "pasos_previos": "Analgesia, educación, actividad física, manejo del dolor, modificar actividades.",
    "no_corresponde_o_destino_alterno": "Nutrición si obesidad salvo banderas rojas.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Patología lumbar CCSS 2024-2028",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "orl-absceso-periamigdalino",
    "especialidad": "Otorrinolaringología",
    "condicion": "Absceso periamigdalino",
    "grupo_etario": "grupo: Mayores de 13 años\nexclusiones: Menores de 13 años\nGestantes\nEncamamiento prolongado",
    "prioridad": "Grado 1 / urgencias",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Todos los casos deben referirse al servicio de urgencias.",
    "signos_alarma_urgencias": "Trismus\nAbultamiento de paladar blando\nDesplazamiento contralateral de úvula y tejidos",
    "examenes_laboratorio": "Hemograma\nPruebas de función renal en contexto de urgencias",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción clínica dirigida de la orofaringe y estado general",
    "manejo_previo": "",
    "pasos_previos": "Diferenciar de amigdalitis aguda o flegmonosa.",
    "no_corresponde_o_destino_alterno": "Servicio de urgencias.",
    "observaciones": "Al palpar pueden sentirse fluctuaciones o crépitos, no solo induración. Fuente: ORL 2021.",
    "alertas": [],
    "fuente": [
      "Al palpar pueden sentirse fluctuaciones o crépitos, no solo induración. Fuente: ORL 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "orl-amigdalitis-cronica",
    "especialidad": "Otorrinolaringología",
    "condicion": "Amigdalitis crónica",
    "grupo_etario": "grupo: Mayores de 13 años\nexclusiones: Menores de 13 años\nGestantes\nEncamamiento prolongado",
    "prioridad": "Según tabla ORL",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Más de 7 episodios en 1 año.\n5 episodios por año en 2 años.\n3 episodios por año en 3 años.\nTodos los casos con obstrucción nasal.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Número de episodios por año\nTiempo de evolución\nTratamientos previos",
    "manejo_previo": "Tratamiento médico previo documentado.",
    "pasos_previos": "Documentar frecuencia real de episodios.",
    "no_corresponde_o_destino_alterno": "Continuar manejo en primer nivel si no cumple criterio de recurrencia o obstrucción.",
    "observaciones": "Fuente: ORL 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: ORL 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "orl-general-2021",
    "especialidad": "Otorrinolaringología",
    "condicion": "Referencia general a ORL",
    "grupo_etario": "grupo: Mayores de 13 años\nexclusiones: Menores de 13 años\nMujeres gestantes\nPersonas en encamamiento prolongado",
    "prioridad": "Urgente / Grado 1 / Grado 2 / Grado 3",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuando el caso requiera tratamiento médico o quirúrgico especializado por ORL y cumpla criterios específicos.",
    "signos_alarma_urgencias": "Absceso periamigdalino y otros cuadros catalogados como urgencias",
    "examenes_laboratorio": "Según patología; p. ej. hemograma y función renal en absceso periamigdalino en contexto de urgencias",
    "gabinete_requerido": "Según condición específica",
    "requisitos_expediente": "Nombre del centro de procedencia, médico que refiere y fecha\nFicha de identificación, edad, estado civil, condición laboral y escolaridad\nAntecedentes patológicos y no patológicos\nSintomatología, tiempo de evolución y tratamiento recibido\nAntecedentes heredofamiliares\nAntecedentes quirúrgicos\nExamen físico dirigido de oídos, nariz, cavidad oral, orofaringe y cuello\nJustificación clara del motivo de referencia y si es para tratamiento médico o quirúrgico\nNombre, dosis y tiempo de los tratamientos ya utilizados",
    "manejo_previo": "Deben consignarse de forma detallada nombres, dosis y tiempo.",
    "pasos_previos": "Verificar que el paciente no esté excluido por edad, gestación o encamamiento prolongado.\nRegistrar condiciones de vulnerabilidad, etnia, idioma y acceso geográfico si aplican.",
    "no_corresponde_o_destino_alterno": "Definir según red y condición clínica; urgencias cuando aplique.",
    "observaciones": "Fuente: ORL 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: ORL 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_adenopatias_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Adenopatías",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Diámetro >2 cm; localización axilar, supraclavicular o epitroclear; consistencia pétrea; adherencia a planos profundos; bordes irregulares; ulceración superficial; crecimiento progresivo; en neonatos >0.5 cm en cualquier localización; fistulización; sudoración nocturna.",
    "signos_alarma_urgencias": "Afectación del estado general; fiebre prolongada; pérdida de peso.",
    "examenes_laboratorio": "Hemograma completo.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción completa de adenopatía y localización.",
    "manejo_previo": "",
    "pasos_previos": "Descartar enfermedad por arañazo de gato, tuberculosis o actinomicosis si hay fistulización.",
    "no_corresponde_o_destino_alterno": "Urgencias si importante afectación del estado general.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_adenopatias_cupo",
    "especialidad": "Pediatría",
    "condicion": "Adenopatías de menor prioridad",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Duración de más de 4 semanas; adenopatías cervicales mayores de 1 cm o inguinales mayores de 1,5 cm.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma completo; considerar serologías virales previas si es posible.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción del tamaño y localización de las adenopatías.",
    "manejo_previo": "",
    "pasos_previos": "Valorar serologías virales previas a la referencia cuando sea posible.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "anemia_ped_leve",
    "especialidad": "Pediatría",
    "condicion": "Anemia pediátrica leve por probable deficiencia de hierro",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Según severidad, estabilidad hemodinámica y respuesta terapéutica",
    "cie10_sugeridos": [
      "D50"
    ],
    "nivel_referencia_sugerido": "Primer nivel / no referir inicialmente",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "6 meses a <5 años: Hb 10 a 10.9 g/dL.",
        "decision": "I nivel"
      },
      {
        "nivel": "Azul",
        "criterio": "5 a <12 años: Hb 11 a 11.4 g/dL.",
        "decision": "I nivel"
      },
      {
        "nivel": "Azul",
        "criterio": "12 a <14 años: Hb 11 a 11.9 g/dL.",
        "decision": "I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Persiste anemia al final del tratamiento con adherencia adecuada.",
        "decision": "Pediatría prioritaria"
      }
    ],
    "criterios_referencia": "Manejo inicial en EBAIS. Valorar hemograma integral con VCM bajo, hipocromía y microcitosis. Prescribir hierro elemental polimaltosado 4-6 mg/kg/día durante 4 meses ininterrumpidos. Realizar hemograma al final del tratamiento. Si Hb no normaliza, valorar adherencia; si adherencia adecuada, referir a Pediatría con prioridad.",
    "signos_alarma_urgencias": "Emergencias aplica únicamente si existe anemia severa con inestabilidad hemodinámica o compromiso clínico importante. La anemia leve y moderada estable se manejan inicialmente en primer nivel con seguimiento.",
    "examenes_laboratorio": "Hemograma completo. Si persiste anemia: hemograma con reticulocitos, morfología, heces por parásitos seriado x3, sangre oculta en heces y EGO.",
    "gabinete_requerido": "No aplica de rutina. Según sospecha etiológica o criterio pediátrico.",
    "requisitos_expediente": "Edad, peso, Hb, VCM/HCM/RDW si disponibles, morfología, síntomas, estabilidad hemodinámica, dosis de hierro mg/kg/día, adherencia, alimentación, fecha de inicio del tratamiento, fecha y resultado de hemograma control, interpretación de prueba terapéutica.",
    "manejo_previo": "Hierro elemental polimaltosado vía oral 4-6 mg/kg/día para tratamiento. Profilaxis según edad y riesgo. Educación alimentaria y adherencia. Ajustar dosis al peso en cada cita.",
    "pasos_previos": "Clasificar severidad por edad y Hb; verificar estabilidad; documentar adherencia y dosis; interpretar hemograma completo; decidir seguimiento, Nutrición o Pediatría según algoritmo.",
    "no_corresponde_o_destino_alterno": "No referir anemia leve sin completar tratamiento y control. No referir anemia moderada estable sin prueba terapéutica, salvo datos clínicos/laboratorio de importancia. Referir a Nutrición si hay problemas alimentarios/adherencia que limitan respuesta.",
    "observaciones": "Motor v8: anemia pediátrica depende de severidad, estabilidad hemodinámica y respuesta a prueba terapéutica.",
    "alertas": [
      "No referir anemia leve de entrada",
      "Falta hemograma control a 4 meses",
      "Si persiste con adherencia adecuada: Pediatría"
    ],
    "fuente": [
      "LT.GM.DDSS.310323. Diagnóstico y manejo de anemia ferropénica en niños y niñas en el Primer Nivel de Atención. CCSS. Vigencia 2023-2026."
    ],
    "motor_especial": "anemia_pediatrica"
  },
  {
    "id": "anemia_ped_moderada",
    "especialidad": "Pediatría",
    "condicion": "Anemia pediátrica moderada y prueba terapéutica",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Según severidad, estabilidad hemodinámica y respuesta terapéutica",
    "cie10_sugeridos": [
      "D64.9",
      "D50"
    ],
    "nivel_referencia_sugerido": "Primer nivel con prueba terapéutica; Pediatría si falla con adherencia adecuada",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "6 meses a <5 años: Hb 7 a 9.9 g/dL, estable.",
        "decision": "I nivel + control 1 mes"
      },
      {
        "nivel": "Naranja",
        "criterio": "5 a <12 años o 12 a <14 años: Hb 8 a 10.9 g/dL, estable.",
        "decision": "I nivel + control 1 mes"
      },
      {
        "nivel": "Verde",
        "criterio": "Prueba terapéutica positiva: Hb aumenta ≥1 g/dL al mes.",
        "decision": "Continuar I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Prueba negativa con problemas de adherencia/alimentación.",
        "decision": "Corregir + Nutrición prioritaria"
      },
      {
        "nivel": "Naranja",
        "criterio": "Prueba negativa sin problemas de adherencia/alimentación.",
        "decision": "Pediatría prioritaria"
      }
    ],
    "criterios_referencia": "Indicar hierro elemental polimaltosado 4-6 mg/kg/día. Control de hemograma después de 1 mes completo de terapia oral. Prueba positiva: Hb aumenta ≥1 g/dL; continuar hierro terapéutico hasta normalización y luego 3 meses adicionales. Prueba negativa: revisar adherencia, dosis por kg y alimentación. Si hay problemas de adherencia/alimentación, corregir, referir a Nutrición prioritaria y repetir seguimiento en 1-2 meses. Si no hay problemas de adherencia/alimentación, referir a Pediatría prioritaria manteniendo hierro. Si no normaliza máximo a 4 meses aun con prueba positiva, referir a Pediatría.",
    "signos_alarma_urgencias": "Emergencias aplica únicamente si existe anemia severa con inestabilidad hemodinámica o compromiso clínico importante. La anemia leve y moderada estable se manejan inicialmente en primer nivel con seguimiento.",
    "examenes_laboratorio": "Hemograma completo al mes. Para Pediatría: hemograma con reticulocitos, morfología, heces por parásitos seriado x3, sangre oculta en heces y EGO.",
    "gabinete_requerido": "No aplica de rutina. Según sospecha etiológica o criterio pediátrico.",
    "requisitos_expediente": "Edad, peso, Hb, VCM/HCM/RDW si disponibles, morfología, síntomas, estabilidad hemodinámica, dosis de hierro mg/kg/día, adherencia, alimentación, fecha de inicio del tratamiento, fecha y resultado de hemograma control, interpretación de prueba terapéutica.",
    "manejo_previo": "Hierro elemental polimaltosado vía oral 4-6 mg/kg/día para tratamiento. Profilaxis según edad y riesgo. Educación alimentaria y adherencia. Ajustar dosis al peso en cada cita.",
    "pasos_previos": "Clasificar severidad por edad y Hb; verificar estabilidad; documentar adherencia y dosis; interpretar hemograma completo; decidir seguimiento, Nutrición o Pediatría según algoritmo.",
    "no_corresponde_o_destino_alterno": "No referir anemia leve sin completar tratamiento y control. No referir anemia moderada estable sin prueba terapéutica, salvo datos clínicos/laboratorio de importancia. Referir a Nutrición si hay problemas alimentarios/adherencia que limitan respuesta.",
    "observaciones": "Motor v8: anemia pediátrica depende de severidad, estabilidad hemodinámica y respuesta a prueba terapéutica.",
    "alertas": [
      "No referir moderada estable sin prueba terapéutica salvo alarma",
      "Prueba válida solo con ≥1 mes completo de hierro",
      "Si falla y adherencia adecuada: Pediatría",
      "Si falla por alimentación/adherencia: Nutrición prioritaria"
    ],
    "fuente": [
      "LT.GM.DDSS.310323. Diagnóstico y manejo de anemia ferropénica en niños y niñas en el Primer Nivel de Atención. CCSS. Vigencia 2023-2026."
    ],
    "motor_especial": "anemia_pediatrica"
  },
  {
    "id": "anemia_ped_severa",
    "especialidad": "Pediatría",
    "condicion": "Anemia pediátrica severa",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Según severidad, estabilidad hemodinámica y respuesta terapéutica",
    "cie10_sugeridos": [
      "D64.9",
      "D50"
    ],
    "nivel_referencia_sugerido": "Pediatría prioritaria si estable; Emergencias si inestable",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "<5 años: Hb <7 g/dL, hemodinámicamente estable.",
        "decision": "Pediatría prioritaria"
      },
      {
        "nivel": "Naranja",
        "criterio": ">=5 años: Hb <8 g/dL, hemodinámicamente estable.",
        "decision": "Pediatría prioritaria"
      },
      {
        "nivel": "Rojo",
        "criterio": "Anemia severa con inestabilidad hemodinámica o compromiso clínico.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Si está hemodinámicamente estable: indicar hierro elemental polimaltosado 4-6 mg/kg/día por 1 mes y referir a Pediatría con prioridad o comentar con Pediatra según red. Si está hemodinámicamente inestable: referir al Servicio de Emergencias.",
    "signos_alarma_urgencias": "Emergencias aplica únicamente si existe anemia severa con inestabilidad hemodinámica o compromiso clínico importante. La anemia leve y moderada estable se manejan inicialmente en primer nivel con seguimiento.",
    "examenes_laboratorio": "Hemograma completo. Para Pediatría: hemograma con reticulocitos, morfología, heces por parásitos seriado x3, sangre oculta en heces y EGO. Según condición clínica, laboratorios urgentes por ruta médica.",
    "gabinete_requerido": "No aplica de rutina. Según sospecha etiológica o criterio pediátrico.",
    "requisitos_expediente": "Edad, peso, Hb, VCM/HCM/RDW si disponibles, morfología, síntomas, estabilidad hemodinámica, dosis de hierro mg/kg/día, adherencia, alimentación, fecha de inicio del tratamiento, fecha y resultado de hemograma control, interpretación de prueba terapéutica.",
    "manejo_previo": "Hierro elemental polimaltosado vía oral 4-6 mg/kg/día para tratamiento. Profilaxis según edad y riesgo. Educación alimentaria y adherencia. Ajustar dosis al peso en cada cita.",
    "pasos_previos": "Clasificar severidad por edad y Hb; verificar estabilidad; documentar adherencia y dosis; interpretar hemograma completo; decidir seguimiento, Nutrición o Pediatría según algoritmo.",
    "no_corresponde_o_destino_alterno": "No referir anemia leve sin completar tratamiento y control. No referir anemia moderada estable sin prueba terapéutica, salvo datos clínicos/laboratorio de importancia. Referir a Nutrición si hay problemas alimentarios/adherencia que limitan respuesta.",
    "observaciones": "Motor v8: anemia pediátrica depende de severidad, estabilidad hemodinámica y respuesta a prueba terapéutica.",
    "alertas": [
      "Anemia severa estable: Pediatría prioritaria",
      "Anemia severa inestable: Emergencias",
      "No esperar 4 meses en anemia severa"
    ],
    "fuente": [
      "LT.GM.DDSS.310323. Diagnóstico y manejo de anemia ferropénica en niños y niñas en el Primer Nivel de Atención. CCSS. Vigencia 2023-2026."
    ],
    "motor_especial": "anemia_pediatrica"
  },
  {
    "id": "pedia_arritmia_cupo",
    "especialidad": "Pediatría",
    "condicion": "Arritmia a la auscultación cardíaca en niño asintomático",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Arritmia a la auscultación cardíaca con paciente asintomático.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Electrocardiograma.",
    "requisitos_expediente": "Auscultación; medicamentos actuales; tamizaje cardíaco neonatal si disponible.",
    "manejo_previo": "",
    "pasos_previos": "Considerar que la arritmia sinusal respiratoria puede ser normal.",
    "no_corresponde_o_destino_alterno": "Seguimiento clínico si corresponde a arritmia sinusal respiratoria.",
    "observaciones": "Considerar referencia si usa imipramina, propanolol, metilfenidato u otros fármacos que alteren el ritmo.",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_arritmia_urgencias",
    "especialidad": "Pediatría",
    "condicion": "Arritmia cardíaca sintomática aguda",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Urgencias",
    "cie10_sugeridos": [
      "R55"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Niño o niña con arritmia sintomática aguda.",
    "signos_alarma_urgencias": "Sudoración; palidez; lipotimia o síncope; hipotensión.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Electrocardiograma si es posible realizarlo.",
    "requisitos_expediente": "Síntomas asociados; estado hemodinámico.",
    "manejo_previo": "",
    "pasos_previos": "Valorar rápidamente síntomas y estado hemodinámico.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_asma",
    "especialidad": "Pediatría",
    "condicion": "Asma pediátrica con mal control",
    "grupo_etario": "Niños y niñas; incluye todos los menores de 5 años",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "J45"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Mayor de 5 años que no logra control con beclometasona a dosis bajas pese a control ambiental, adherencia y seguimiento apropiado; todos los menores de 5 años.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Adherencia; control ambiental; tratamiento inhalado actual; técnica de uso.",
    "manejo_previo": "",
    "pasos_previos": "Verificar uso correcto del espaciador.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_baja_talla",
    "especialidad": "Pediatría",
    "condicion": "Baja talla",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo / según criterio",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Niño con baja talla luego de seguimiento por 6 meses en el EBAIS con velocidad de crecimiento lenta para su edad; baja talla severa.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma; glicemia; PFH; PFR; EGO; frotis de heces.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Talla de ambos padres.",
    "manejo_previo": "",
    "pasos_previos": "Seguimiento de crecimiento por 6 meses en EBAIS.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_bronquiolitis",
    "especialidad": "Pediatría",
    "condicion": "Bronquiolitis",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuadros graves que requirieron hospitalización o cuadros recurrentes que ameriten descartar otras patologías.",
    "signos_alarma_urgencias": "Dificultad respiratoria.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Radiografía AP de tórax.",
    "requisitos_expediente": "Antecedente de hospitalización y recurrencia.",
    "manejo_previo": "",
    "pasos_previos": "",
    "no_corresponde_o_destino_alterno": "Urgencias si dificultad respiratoria.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_cefalea_cupo",
    "especialidad": "Pediatría",
    "condicion": "Cefalea a cupo",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "R51"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      }
    ],
    "criterios_referencia": "Cefaleas no clasificables por la historia clínica o que no responden a su tratamiento habitual; cefalea recurrente en menores de 5 años sin causa clara.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia clínica de cefalea.",
    "manejo_previo": "",
    "pasos_previos": "",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_cefalea_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Cefalea con criterios de prioridad",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "R51"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cefalea asociada a alteraciones de la conducta o pérdida de peso sin causa identificable; cefalea que despierta por la noche, matutina diaria, con vómitos recurrentes, aumenta con Valsalva, ejercicio, tos o cambios posturales; cefalea en portadores de válvulas ventriculoperitoneales; cefalea subaguda o crónica que empeora progresivamente o no responde al tratamiento; cefalea con signos o síntomas de pubertad precoz.",
    "signos_alarma_urgencias": "Alteraciones en examen neurológico; pérdida de facultades o de control de esfínteres; salivación profusa; déficit visual; tortícolis.",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción de evolución y respuesta al tratamiento.",
    "manejo_previo": "",
    "pasos_previos": "",
    "no_corresponde_o_destino_alterno": "Urgencias si presenta signos neurológicos de alarma.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_crup_recurrente",
    "especialidad": "Pediatría",
    "condicion": "Crup recurrente",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "J05.0"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Niño con crup recurrente.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Documentar recurrencia y severidad de episodios.",
    "manejo_previo": "",
    "pasos_previos": "Diferenciar de crup agudo con criterios de urgencia.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_dermatitis_atopica",
    "especialidad": "Pediatría",
    "condicion": "Dermatitis atópica",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "L20",
      "L30"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Enfermedad leve a moderada con crisis recurrentes (2 o más por mes); enfermedad que no mejora con abordaje básico; dermatitis atópica severa.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Frecuencia de crisis y respuesta al abordaje básico.",
    "manejo_previo": "",
    "pasos_previos": "Evitar alérgenos e irritantes; uso de emolientes luego del baño; esteroides tópicos por no más de 7 días en crisis; antihistamínicos para controlar el prurito.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_desnutricion_acupo",
    "especialidad": "Pediatría",
    "condicion": "Desnutrición con evolución no satisfactoria",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Niño con desnutrición que va hacia desnutrición severa con evolución no satisfactoria en el primer nivel; desnutrición con comorbilidad importante o que requiere mayor diagnóstico diferencial tras primer control al mes en menores de 2 años o a los 3 meses en mayores de 2 años; niño que se mantiene desnutrido o va hacia desnutrición severa luego de un segundo control e intervenciones en EBAIS por 4 meses.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma completo; proteínas totales y fraccionadas; frotis de heces seriadas (3).",
    "gabinete_requerido": "",
    "requisitos_expediente": "Evolución antropométrica y comorbilidades relevantes.",
    "manejo_previo": "",
    "pasos_previos": "Primer y segundo control en EBAIS con intervenciones; referencia a Nutrición y apoyo comunitario.",
    "no_corresponde_o_destino_alterno": "Nutrición y servicios comunitarios de apoyo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_desnutricion_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Desnutrición severa",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Niño o niña con desnutrición severa al diagnóstico.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma completo; proteínas totales y fraccionadas; frotis de heces seriadas (3).",
    "gabinete_requerido": "",
    "requisitos_expediente": "Documentar estado nutricional y evolución.",
    "manejo_previo": "",
    "pasos_previos": "Referencia simultánea a Nutrición según disponibilidad; valorar otros servicios comunitarios de apoyo como CEN-CINAI, IMAS y CECUDI cuando existan.",
    "no_corresponde_o_destino_alterno": "Nutrición y servicios comunitarios de apoyo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_dolor_abdominal_recurrente_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Dolor abdominal recurrente con signos de alarma",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Dolor abdominal que ha ocurrido al menos en 3 ocasiones durante al menos 3 meses y altera las actividades diarias, asociado a signos y síntomas de alarma.",
    "signos_alarma_urgencias": "Dolor ubicado fuera de la región abdominal central; cambios en hábito intestinal como diarrea, estreñimiento o evacuaciones nocturnas; dolor que despierta en la noche.",
    "examenes_laboratorio": "Hemograma; frotis de heces; examen general de orina; pruebas de función hepática; pruebas de función renal.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia de recurrencia, impacto funcional y signos de alarma.",
    "manejo_previo": "",
    "pasos_previos": "Documentar recurrencia e impacto funcional.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_dolor_toracico_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Dolor torácico con signos y síntomas de alarma",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "R07.4",
      "R55"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Dolor torácico con signos y síntomas de alarma.",
    "signos_alarma_urgencias": "Angina con irradiación a brazo izquierdo/mandíbula, vómitos, diaforesis, disnea o alteración del estado mental; dolor muy intenso irradiado a espalda; dolor con disnea, palpitaciones o síncope; dolor inducido por ejercicio; dolor retroesternal intenso que empeora al acostarse y asociado a fiebre; antecedente de enfermedad cardiológica o reumatológica, Kawasaki, drepanocitosis, malignidad, cirugía cardiaca reciente, radiación mediastínica, insuficiencia renal, tuberculosis o VIH; examen cardiorrespiratorio anormal; ECG anormal o dudoso.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Radiografía de tórax; electrocardiograma.",
    "requisitos_expediente": "Descripción del dolor; antecedentes relevantes; examen físico; ECG y Rx si están disponibles.",
    "manejo_previo": "",
    "pasos_previos": "Si agudo y severo, referir a Urgencias.",
    "no_corresponde_o_destino_alterno": "Seguimiento en primer nivel si no hay signos de alarma y no es recurrente relevante.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_dolor_toracico_cupo",
    "especialidad": "Pediatría",
    "condicion": "Dolor torácico recurrente sin signos de alarma",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "R07.4"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      }
    ],
    "criterios_referencia": "Dolor torácico recurrente sin signos y síntomas de alarma.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Radiografía de tórax; electrocardiograma.",
    "requisitos_expediente": "Frecuencia de episodios; ausencia documentada de signos de alarma.",
    "manejo_previo": "",
    "pasos_previos": "Descartar signos y síntomas de alarma antes de clasificar como a cupo.",
    "no_corresponde_o_destino_alterno": "Seguimiento en primer nivel si cuadro autolimitado.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_no_referir_dolores_crecimiento",
    "especialidad": "Pediatría",
    "condicion": "Dolores de crecimiento",
    "grupo_etario": "Niños entre 3 y 6 años",
    "prioridad": "No referir",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "No se refiere a Pediatría ni a Ortopedia cuando se trate de dolor en miembros inferiores inespecífico, nocturno, tras día activo, sin síntomas diurnos ni fiebre.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Documentar ausencia de signos de alarma.",
    "manejo_previo": "",
    "pasos_previos": "Explicar a la familia que se consideran normales si cumplen criterios típicos.",
    "no_corresponde_o_destino_alterno": "No referir.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_encopresis",
    "especialidad": "Pediatría",
    "condicion": "Encopresis / incontinencia fecal",
    "grupo_etario": "Niños y niñas con desarrollo mental de al menos 4 años",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Incontinencia fecal retentiva con impactación fecal y diarrea de rebosamiento; incontinencia fecal no retentiva durante al menos 1 mes, en lugares inapropiados a su contexto sociocultural y sin retención fecal.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Definir si es retentiva o no retentiva.",
    "manejo_previo": "",
    "pasos_previos": "Iniciar manejo de estreñimiento si aplica; en incontinencia fecal no retentiva valorar referencia a Psicología.",
    "no_corresponde_o_destino_alterno": "Psicología si no retentiva.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_estrenimiento",
    "especialidad": "Pediatría",
    "condicion": "Estreñimiento",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Todo niño o niña menor de 1 año; todo mayor de 1 año que no mejora pese a intervenciones en primer nivel o que tenga signos de alarma; todo niño o niña con impactación fecal resuelta en urgencias pero que requiere seguimiento.",
    "signos_alarma_urgencias": "Inicio del estreñimiento desde el primer mes de vida; heces en cinta; sangre en heces sin fisuras anales; inadecuada ganancia de peso y talla; vómitos biliosos asociados con distensión abdominal.",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Respuesta a intervenciones de primer nivel y signos de alarma.",
    "manejo_previo": "",
    "pasos_previos": "Manejo en primer nivel; si vómitos biliosos con distensión abdominal, referir a urgencias.",
    "no_corresponde_o_destino_alterno": "Urgencias si vómitos biliosos con distensión abdominal.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_hipertrofia_adenoides",
    "especialidad": "Pediatría",
    "condicion": "Hipertrofia de adenoides",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "H66"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Hipertrofia adenoidea con obstrucción nasal crónica; adenoiditis crónica con ronquido y rinorrea persistente, respiración ruidosa con boca abierta; asociación con malformación craneofacial, otitis media aguda recidivante, otitis media crónica o secretora persistente, síndrome de apnea obstructiva del sueño o maloclusión dentaria.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Radiografía de cavum faríngeo.",
    "requisitos_expediente": "Síntomas obstructivos nasales y asociaciones clínicas descritas.",
    "manejo_previo": "",
    "pasos_previos": "La referencia a ORL la hace el pediatra luego de valoración y manejo médico con esteroides intranasales y antihistamínicos.",
    "no_corresponde_o_destino_alterno": "ORL posterior a valoración pediátrica.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_hipertrofia_amigdalas",
    "especialidad": "Pediatría",
    "condicion": "Hipertrofia de amígdalas",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo / prioridad si sospecha malignidad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Al menos 7 episodios documentados en últimos 12 meses; apneas obstructivas; maloclusión dentaria secundaria; amigdalectomía si 7 episodios en último año, 5 por año en últimos 2 años o 3 por año en últimos 3 años.",
    "signos_alarma_urgencias": "Absceso periamigdalino o linfadenitis cervical supurativa asociados a amigdalitis recurrente con necesidad de incisión y drenaje deben ir a Urgencias.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Radiografía de cavum faríngeo si se sospecha coexistencia de hipertrofia de adenoides.",
    "requisitos_expediente": "Documentación de episodios y sospecha de apneas.",
    "manejo_previo": "",
    "pasos_previos": "Documentar número de episodios.",
    "no_corresponde_o_destino_alterno": "Prioridad si sospecha de malignidad por hipertrofia unilateral progresiva no relacionada con infección.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_ictericia",
    "especialidad": "Pediatría",
    "condicion": "Ictericia",
    "grupo_etario": "Menores de 1 año o cualquier edad con hiperbilirrubinemia directa",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Menores de 1 año; niño o niña de cualquier edad con hiperbilirrubinemia directa.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Pruebas de función hepática con bilirrubinas totales y fraccionadas; hemograma completo; reticulocitos.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Si hay dificultades para exámenes oportunos en I nivel, comunicarse con pediatra correspondiente para asegurar valoración prioritaria.",
    "manejo_previo": "",
    "pasos_previos": "Intentar realizar exámenes oportunamente o coordinar valoración prioritaria.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_itu_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Infección del tracto urinario (ITU) con criterio de prioridad",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "ITU con compromiso importante del estado general; tolerancia oral no garantizada; condición sociofamiliar con riesgo de mala adherencia al tratamiento.",
    "signos_alarma_urgencias": "Compromiso importante del estado general; mala tolerancia oral.",
    "examenes_laboratorio": "Examen general de orina; urocultivo.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción del episodio; estado general; adherencia esperada al tratamiento.",
    "manejo_previo": "",
    "pasos_previos": "Tomar EGO y urocultivo previo a la referencia cuando sea posible.",
    "no_corresponde_o_destino_alterno": "Urgencias si deterioro agudo importante.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_itu_acupo",
    "especialidad": "Pediatría",
    "condicion": "Infección del tracto urinario (ITU) de primera vez en menores de 2 años",
    "grupo_etario": "Niños y niñas menores de 2 años",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Niños y niñas menores de 2 años con antecedente de una ITU de primera vez.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Examen general de orina; urocultivo.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Antecedente documentado de ITU y evolución clínica.",
    "manejo_previo": "",
    "pasos_previos": "Confirmar ITU con estudios básicos.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_infeccion_recurrente",
    "especialidad": "Pediatría",
    "condicion": "Infección recurrente",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad / A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Niño o niña con infecciones a repetición que sugieran inmunodeficiencia o curso clínico fuera de lo esperado para la edad.",
    "signos_alarma_urgencias": "Compromiso importante del estado general; infecciones severas o complicadas.",
    "examenes_laboratorio": "Hemograma completo; otros estudios según sospecha clínica.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Número y tipo de infecciones por año; antecedentes personales y familiares; evolución clínica.",
    "manejo_previo": "",
    "pasos_previos": "Documentar claramente recurrencia y gravedad; descartar causas locales frecuentes.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "Sospechar inmunodeficiencia cuando la frecuencia o severidad sean inusuales.",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_leucopenia_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Leucopenia con signos de alarma",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Leucopenia en al menos dos hemogramas tomados en distintos momentos con intervalo de al menos una semana, en usuario sin enfermedad aguda viral, asociada a síntomas o signos de alarma.",
    "signos_alarma_urgencias": "Úlceras bucales; abscesos cutáneos; adenopatías; hepatoesplenomegalia; sospecha de malignidad.",
    "examenes_laboratorio": "Al menos dos hemogramas con una semana de diferencia.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Confirmar dos hemogramas separados por una semana; documentar ausencia de enfermedad aguda viral.",
    "manejo_previo": "",
    "pasos_previos": "Tomar en cuenta condiciones especiales de riesgo como síndrome de Down.",
    "no_corresponde_o_destino_alterno": "Urgencias ante sospecha de malignidad.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_leucopenia_acupo",
    "especialidad": "Pediatría",
    "condicion": "Leucopenia sin signos de alarma",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Leucopenia en al menos dos hemogramas tomados en distintos momentos con intervalo de al menos una semana, en usuario sin enfermedad aguda viral y ausencia de síntomas y signos de alarma.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Al menos dos hemogramas con una semana de diferencia.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Dos hemogramas con una semana de diferencia; ausencia de signos de alarma.",
    "manejo_previo": "",
    "pasos_previos": "Descartar enfermedad viral aguda al momento de confirmar la leucopenia.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_macrocefalia_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Macrocefalia con alteraciones o crecimiento acelerado",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "R51"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Niño con macrocefalia que presenta alteraciones del examen físico o neurodesarrollo para la edad, o crecimiento acelerado de la circunferencia cefálica en el primer año de vida.",
    "signos_alarma_urgencias": "Cefaleas; vómitos; irritabilidad; somnolencia; rechazo de la alimentación; alteraciones en la marcha; síndrome cerebeloso; alteraciones de pares craneales; edema de papila; déficit motor; convulsiones; estrabismo; signos del sol poniente; alteraciones de la mirada vertical conjugada; nistagmus.",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Curva de crecimiento cefálico; examen físico y neurodesarrollo.",
    "manejo_previo": "",
    "pasos_previos": "Documentar crecimiento cefálico seriado.",
    "no_corresponde_o_destino_alterno": "Urgencias si hay síntomas sospechosos de hidrocefalia o lesión ocupante.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_macrocefalia_acupo",
    "especialidad": "Pediatría",
    "condicion": "Macrocefalia sin alteraciones al examen físico o neurodesarrollo",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Niño con macrocefalia sin alteraciones al examen físico o neurodesarrollo.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Curva de crecimiento cefálico y ausencia de alteraciones clínicas.",
    "manejo_previo": "",
    "pasos_previos": "Seguimiento del crecimiento cefálico.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_microcefalia_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Microcefalia con alteraciones clínicas",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Niño con microcefalia y alteraciones en examen físico, neurológico o neurodesarrollo.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Examen físico, neurológico y valoración del neurodesarrollo.",
    "manejo_previo": "",
    "pasos_previos": "Confirmar mediciones seriadas del perímetro cefálico.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_microcefalia_acupo",
    "especialidad": "Pediatría",
    "condicion": "Microcefalia persistente sin alteraciones clínicas",
    "grupo_etario": "Niños menores de 3 años",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Niño menor de 3 años con microcefalia que se mantiene en más de una valoración de crecimiento y desarrollo, sin alteraciones del examen físico, neurológico o del neurodesarrollo.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Ninguno.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Más de una valoración de crecimiento y desarrollo.",
    "manejo_previo": "",
    "pasos_previos": "Seguimiento seriado del crecimiento y desarrollo.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_hta_presion_elevada",
    "especialidad": "Pediatría",
    "condicion": "Presión arterial elevada e hipertensión arterial en niños y niñas",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioritaria o Urgencias según estadio/síntomas",
    "cie10_sugeridos": [
      "I10"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "PA elevada persistente luego de 1 año de control en primer nivel; HTA-E1 persistente luego de 4-6 semanas de control; HTA-E2 asintomática persistente luego de una semana de control ambulatorio; cualquier PAE o HTA con exámenes alterados que sugieran disfunción renal aguda/crónica o HTA secundaria.",
    "signos_alarma_urgencias": "Niño o niña sintomático con HTA-E2 debe ser referido a Urgencias según red.",
    "examenes_laboratorio": "PFR y electrolitos recientes; otros laboratorios si sospecha causa secundaria.",
    "gabinete_requerido": "Monitoreo de la PA.",
    "requisitos_expediente": "Registro de monitoreo de PA; evolución temporal; presencia o ausencia de síntomas.",
    "manejo_previo": "",
    "pasos_previos": "Solicitar monitoreo de PA; realizar control ambulatorio según protocolo.",
    "no_corresponde_o_destino_alterno": "Urgencias si sintomático.",
    "observaciones": "Considerar HTA de gabacha blanca y HTA enmascarada.",
    "alertas": [],
    "fuente": [
      "PAC HTA niños y niñas 2023",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "anemia_ped_nutricion_apoyo",
    "especialidad": "Pediatría",
    "condicion": "Referencia a Nutrición por anemia ferropénica infantil",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Según severidad, estabilidad hemodinámica y respuesta terapéutica",
    "cie10_sugeridos": [
      "D50",
      "Z71.3"
    ],
    "nivel_referencia_sugerido": "Nutrición prioritaria como apoyo cuando hay problemas de alimentación/adherencia",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Problemas de calidad alimentaria, dieta restrictiva, baja ingesta de hierro o inhibidores de absorción.",
        "decision": "Nutrición"
      },
      {
        "nivel": "Naranja",
        "criterio": "Anemia moderada con prueba negativa asociada a alimentación/adherencia.",
        "decision": "Nutrición prioritaria + seguimiento médico"
      },
      {
        "nivel": "Azul",
        "criterio": "Anemia leve sin barreras alimentarias y manejo médico claro.",
        "decision": "I nivel médico"
      }
    ],
    "criterios_referencia": "Nutrición se recomienda como apoyo prioritario cuando la falta de respuesta se asocia a adherencia, calidad alimentaria, dieta baja en hierro, uso de inhibidores de absorción o necesidad de educación intensiva. No sustituye Pediatría cuando la falla terapéutica persiste con adherencia adecuada.",
    "signos_alarma_urgencias": "Emergencias aplica únicamente si existe anemia severa con inestabilidad hemodinámica o compromiso clínico importante. La anemia leve y moderada estable se manejan inicialmente en primer nivel con seguimiento.",
    "examenes_laboratorio": "Hemograma, datos antropométricos, historia alimentaria, tratamiento indicado, dosis de hierro y adherencia.",
    "gabinete_requerido": "No aplica de rutina. Según sospecha etiológica o criterio pediátrico.",
    "requisitos_expediente": "Edad, peso, Hb, VCM/HCM/RDW si disponibles, morfología, síntomas, estabilidad hemodinámica, dosis de hierro mg/kg/día, adherencia, alimentación, fecha de inicio del tratamiento, fecha y resultado de hemograma control, interpretación de prueba terapéutica.",
    "manejo_previo": "Hierro elemental polimaltosado vía oral 4-6 mg/kg/día para tratamiento. Profilaxis según edad y riesgo. Educación alimentaria y adherencia. Ajustar dosis al peso en cada cita.",
    "pasos_previos": "Clasificar severidad por edad y Hb; verificar estabilidad; documentar adherencia y dosis; interpretar hemograma completo; decidir seguimiento, Nutrición o Pediatría según algoritmo.",
    "no_corresponde_o_destino_alterno": "No referir anemia leve sin completar tratamiento y control. No referir anemia moderada estable sin prueba terapéutica, salvo datos clínicos/laboratorio de importancia. Referir a Nutrición si hay problemas alimentarios/adherencia que limitan respuesta.",
    "observaciones": "Motor v8: anemia pediátrica depende de severidad, estabilidad hemodinámica y respuesta a prueba terapéutica.",
    "alertas": [
      "Nutrición no sustituye Pediatría si falla terapéutica con adherencia adecuada",
      "Educar: hierro no mancha ni daña dientes",
      "Evitar administrar hierro con café, té o lácteos excepto leche materna"
    ],
    "fuente": [
      "LT.GM.DDSS.310323. Diagnóstico y manejo de anemia ferropénica en niños y niñas en el Primer Nivel de Atención. CCSS. Vigencia 2023-2026."
    ],
    "motor_especial": "anemia_pediatrica"
  },
  {
    "id": "pedia_general",
    "especialidad": "Pediatría",
    "condicion": "Referencia pediátrica general",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad o a cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Cuando se agote la capacidad resolutiva del primer nivel o el cuadro requiera especialidad pediátrica.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Según motivo clínico.",
    "gabinete_requerido": "Según motivo clínico.",
    "requisitos_expediente": "Datos del centro; identificación del usuario; antecedentes heredofamiliares y personales; sintomatología, evolución y tratamiento; antropometría; examen físico y neurológico; desarrollo en menores de 6 años; laboratorios y gabinete relacionados.",
    "manejo_previo": "",
    "pasos_previos": "No omitir justificación clara del motivo de referencia.",
    "no_corresponde_o_destino_alterno": "Continuar manejo en primer nivel si el caso es resoluble localmente.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_rinitis_alergica_2020",
    "especialidad": "Pediatría",
    "condicion": "Rinitis alérgica pediátrica (lineamiento 2020 de referencia)",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "J30"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Persistente sin respuesta a medidas de control ambiental y antihistamínicos disponibles en I nivel; rinitis persistente en menor de 2 años.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Persistencia de síntomas; respuesta insuficiente al manejo ambiental y antihistamínico.",
    "manejo_previo": "",
    "pasos_previos": "Control ambiental y antihistamínicos disponibles en I nivel.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_sincope_prioridad",
    "especialidad": "Pediatría",
    "condicion": "Síncope con sospecha de origen cardiológico",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Prioridad",
    "cie10_sugeridos": [
      "R07.4",
      "R55"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Antecedente reciente de síncope con sospecha de origen cardiológico: ocurre durante el ejercicio; dolor torácico o palpitaciones antes/durante el episodio; soplos orgánicos; dura más de 1 minuto; recurrente; antecedente personal de cardiopatía; antecedente familiar de muerte cardíaca temprana, muerte súbita inexplicada, síndrome de QT largo o síncope recurrente.",
    "signos_alarma_urgencias": "Sospecha de origen cardiológico con recurrencia o signos de alto riesgo.",
    "examenes_laboratorio": "Hemograma; glicemia en ayunas.",
    "gabinete_requerido": "Radiografía de tórax; EKG.",
    "requisitos_expediente": "Descripción completa del episodio y antecedentes familiares/personales.",
    "manejo_previo": "",
    "pasos_previos": "Realizar tamizaje inicial con hemograma, glicemia, Rx tórax y EKG.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_sincope_acupo",
    "especialidad": "Pediatría",
    "condicion": "Síncope episodio único sin criterios cardiológicos",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "R55"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Niño o niña con un episodio único sin criterios sugestivos de origen cardiológico.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Hemograma; glicemia en ayunas.",
    "gabinete_requerido": "Radiografía de tórax; EKG.",
    "requisitos_expediente": "Descripción del episodio.",
    "manejo_previo": "",
    "pasos_previos": "Tamizaje inicial con hemograma, glicemia, Rx tórax y EKG.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "anemia_ped_tamizaje_profilaxis",
    "especialidad": "Pediatría",
    "condicion": "Tamizaje y profilaxis de anemia ferropénica en niños y niñas",
    "grupo_etario": "Niños y niñas",
    "prioridad": "Según severidad, estabilidad hemodinámica y respuesta terapéutica",
    "cie10_sugeridos": [
      "Z13.0",
      "Z00.1"
    ],
    "nivel_referencia_sugerido": "Primer nivel / seguimiento preventivo",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Hemograma a los 6 meses; solicitud desde consulta de 4 meses; oportuno entre 5 meses 21 días y 9 meses.",
        "decision": "I nivel"
      },
      {
        "nivel": "Azul",
        "criterio": "Tamizaje tardío si consulta entre 9 y 12 meses sin hemograma previo.",
        "decision": "I nivel"
      },
      {
        "nivel": "Azul",
        "criterio": "Del año a los 12 años: hemograma anual; escenario educativo 4-5 años y niñas de 10 años.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Tamizaje con hemograma completo. Menores de un año: realizar a los 6 meses, solicitado desde consulta de 4 meses; oportuno entre 5 meses 21 días y 9 meses; tardío entre 9 y 12 meses. Del año a los 12 años, hemograma anual. Escenario educativo: niños y niñas de 4 y 5 años y niñas de 10 años. Profilaxis: pretérmino o pequeño para edad gestacional 2 mg/kg/día desde 1 mes hasta 12 meses; recién nacido a término 1 mg/kg/día desde 4 meses hasta 12 meses si hemograma normal.",
    "signos_alarma_urgencias": "Emergencias aplica únicamente si existe anemia severa con inestabilidad hemodinámica o compromiso clínico importante. La anemia leve y moderada estable se manejan inicialmente en primer nivel con seguimiento.",
    "examenes_laboratorio": "Hemograma completo. Ajuste de Hb por altitud si aplica.",
    "gabinete_requerido": "No aplica de rutina. Según sospecha etiológica o criterio pediátrico.",
    "requisitos_expediente": "Edad, peso, Hb, VCM/HCM/RDW si disponibles, morfología, síntomas, estabilidad hemodinámica, dosis de hierro mg/kg/día, adherencia, alimentación, fecha de inicio del tratamiento, fecha y resultado de hemograma control, interpretación de prueba terapéutica.",
    "manejo_previo": "Hierro elemental polimaltosado vía oral 4-6 mg/kg/día para tratamiento. Profilaxis según edad y riesgo. Educación alimentaria y adherencia. Ajustar dosis al peso en cada cita.",
    "pasos_previos": "Clasificar severidad por edad y Hb; verificar estabilidad; documentar adherencia y dosis; interpretar hemograma completo; decidir seguimiento, Nutrición o Pediatría según algoritmo.",
    "no_corresponde_o_destino_alterno": "No referir anemia leve sin completar tratamiento y control. No referir anemia moderada estable sin prueba terapéutica, salvo datos clínicos/laboratorio de importancia. Referir a Nutrición si hay problemas alimentarios/adherencia que limitan respuesta.",
    "observaciones": "Motor v8: anemia pediátrica depende de severidad, estabilidad hemodinámica y respuesta a prueba terapéutica.",
    "alertas": [
      "No duplicar hemograma si ya existe resultado normal en el año",
      "Interpretación del hemograma debe anotarse en expediente",
      "Ajustar profilaxis al peso"
    ],
    "fuente": [
      "LT.GM.DDSS.310323. Diagnóstico y manejo de anemia ferropénica en niños y niñas en el Primer Nivel de Atención. CCSS. Vigencia 2023-2026."
    ],
    "motor_especial": "anemia_pediatrica"
  },
  {
    "id": "pedia_tdah",
    "especialidad": "Pediatría",
    "condicion": "Trastorno de déficit de atención con o sin hiperactividad",
    "grupo_etario": "Niños y niñas de 5 años o más",
    "prioridad": "A cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Niño o niña de 5 años o más que en la consulta de Riesgo del Neurodesarrollo presente en la escala SNAP IV los puntos de corte definidos para déficit de atención, hiperactividad/impulsividad o ambas condiciones clínicas.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Pruebas de función tiroidea.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Resumen debe incluir antecedentes familiares de problemas psiquiátricos o de comportamiento; informe del centro educativo de apoyos brindados y resultados; docente a cargo al menos 6 semanas; SNAP IV llenada por familia y docente.",
    "manejo_previo": "",
    "pasos_previos": "Aplicar SNAP IV a familia y docente; documentar apoyos educativos previos.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "Puntos de corte: déficit atención 2,56 docente o 1,78 familia; hiperactividad/impulsividad 2 docente o 1,67 familia; ambas condiciones 2,56 docente y 1,78 familia.",
    "alertas": [],
    "fuente": [
      "Pediatría 2020",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "pedia_rinitis_alergica_2025",
    "especialidad": "Pediatría / Estrategia APER",
    "condicion": "Rinitis alérgica en niños y niñas (lineamiento 2025-2030)",
    "grupo_etario": "Niños y niñas",
    "prioridad": "A cupo a Pediatría; APER si asma + rinitis alérgica y >5 años",
    "cie10_sugeridos": [
      "H66",
      "J32",
      "J45",
      "J30",
      "L20",
      "L30"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Todo niño o niña con diagnóstico de rinitis alérgica a Pediatría; todo mayor de 5 años con diagnóstico de asma y rinitis alérgica a la estrategia APER del primer nivel.",
    "signos_alarma_urgencias": "Obstrucción nasal importante en lactantes con dificultad respiratoria o problemas de alimentación amerita vigilancia clínica reforzada.",
    "examenes_laboratorio": "Hemograma.",
    "gabinete_requerido": "Radiografía de senos paranasales y cavum solo si se sospechan alteraciones estructurales o comorbilidades.",
    "requisitos_expediente": "Confirmar diagnóstico y clasificación; antecedentes familiares de atopia; antecedentes personales de asma, conjuntivitis, dermatitis atópica y otras alergias; edad de inicio; frecuencia; época del año; duración, severidad, desencadenantes, patrón y mejoría; tratamientos previos; hallazgos característicos del examen físico.",
    "manejo_previo": "",
    "pasos_previos": "Recomendar medidas no farmacológicas; tratar comorbilidades como otitis media aguda, rinosinusitis y asma según corresponda.",
    "no_corresponde_o_destino_alterno": "APER para mayores de 5 años con asma + rinitis alérgica.",
    "observaciones": "Código EDUS CIE-10: J304.",
    "alertas": [],
    "fuente": [
      "Rinitis alérgica niños y niñas 2025-2030",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "psicologia_segundo_nivel_criterio_general",
    "especialidad": "Psicología",
    "condicion": "Referencia a Psicología del segundo nivel",
    "grupo_etario": "Según oferta de red",
    "prioridad": "Según complejidad; Emergencias si riesgo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Puede recibir referencias de médicos generales, especialistas, emergencias y psicología I/III nivel cuando la complejidad corresponde a II nivel y la persona se beneficiaría.",
    "signos_alarma_urgencias": "Emergencia/urgencia psicológica o psiquiátrica debe ir a Emergencias.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Motivo, diagnóstico/impresión, acciones realizadas, tratamiento, complejidad que justifica II nivel y centro según red.",
    "manejo_previo": "",
    "pasos_previos": "Definir capacidad del establecimiento receptor; evitar atención simultánea en varios niveles.",
    "no_corresponde_o_destino_alterno": "I o III nivel según complejidad; Emergencias si riesgo.",
    "observaciones": "Debe salvaguardar continuidad y accesibilidad.",
    "alertas": [],
    "fuente": [
      "Lineamiento Psicología 2024",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "psicologia-general-2024",
    "especialidad": "Psicología",
    "condicion": "Referencia y contrarreferencia a Psicología",
    "grupo_etario": "grupo: Tres niveles de atención",
    "prioridad": "Cita a cupo / cita a prioridad / urgencia si descompensación aguda",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      }
    ],
    "criterios_referencia": "Debe mediar referencia para otorgar caso nuevo en psicología.\nLa atención psicológica se organiza a partir del abordaje médico y la ruta de referencia correspondiente.",
    "signos_alarma_urgencias": "Casos con peligro de inminente riesgo y alta letalidad por descompensación aguda de su condición de salud",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Motivo de referencia claramente definido\nEspecialidad o servicio al que está siendo referido el usuario\nDatos suficientes para programación en consulta externa",
    "manejo_previo": "Según abordaje previo del caso y ruta asistencial.",
    "pasos_previos": "Definir si corresponde cita a cupo o cita a prioridad.\nAlinear la referencia con el modelo de atención y la ruta médica previa.",
    "no_corresponde_o_destino_alterno": "Otra disciplina o especialidad del mismo establecimiento o de otro centro según referencia interna o externa.",
    "observaciones": "Fuente: Psicología 2024.",
    "alertas": [],
    "fuente": [
      "Fuente: Psicología 2024.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "psiquiatria_depresion_moderada_grave",
    "especialidad": "Psiquiatría",
    "condicion": "Depresión moderada y grave",
    "grupo_etario": "Adolescentes y adultos",
    "prioridad": "Cupo; urgencias si riesgo agudo",
    "cie10_sugeridos": [
      "F32",
      "F33"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Naranja",
        "criterio": "Caso prioritario, persistente o de complejidad intermedia.",
        "decision": "Prioridad / MF / II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Síntomas persistentes o sin respuesta por más de 12 semanas pese a medidas farmacológicas/no farmacológicas adecuadas; depresión con características psicóticas.",
    "signos_alarma_urgencias": "Riesgo suicida, autolesión, síntomas psicóticos graves, estupor o descompensación.",
    "examenes_laboratorio": "Según comorbilidades.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Historia, evolución, tratamiento, dosis, tiempo, adherencia, examen mental y diferencial con bipolaridad.",
    "manejo_previo": "",
    "pasos_previos": "Tratamiento adecuado por tiempo suficiente; considerar tiempo de acción ISRS/ATC.",
    "no_corresponde_o_destino_alterno": "Emergencias si riesgo agudo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Psiquiatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "psiquiatria_psicosis",
    "especialidad": "Psiquiatría",
    "condicion": "Psicosis",
    "grupo_etario": "Adolescentes y adultos",
    "prioridad": "Urgencias si aguda; crónicos consulta externa",
    "cie10_sugeridos": [
      "F29"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Referir tras descartar causa secundaria u organicidad; también patología dual.",
    "signos_alarma_urgencias": "Psicosis aguda, agitación, riesgo para sí/terceros, delirium, autolesión.",
    "examenes_laboratorio": "Según descarte orgánico.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Examen mental, descarte delirium/organicidad, consumo sustancias, evolución y tratamiento.",
    "manejo_previo": "",
    "pasos_previos": "Descartar causas secundarias.",
    "no_corresponde_o_destino_alterno": "Emergencias si agudo o riesgo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Psiquiatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "psiquiatria-general-2022",
    "especialidad": "Psiquiatría",
    "condicion": "Referencia general a Psiquiatría",
    "grupo_etario": "grupo: I y II nivel según lineamiento",
    "prioridad": "Según cuadro clínico",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Cuando la persona presente patología psiquiátrica que requiera abordaje especializado tras evaluación integral en EBAIS.",
    "signos_alarma_urgencias": "Descompensación mental aguda según lineamientos temporales y criterio clínico",
    "examenes_laboratorio": "Pruebas básicas de laboratorio según sea necesario para descartar causas orgánicas",
    "gabinete_requerido": "Según criterio clínico",
    "requisitos_expediente": "Motivo de consulta\nHistoria clínica completa\nAntecedentes de salud física\nAntecedentes de trastornos mentales, neurológicos o por consumo de sustancias\nAntecedentes familiares\nAntecedentes psicosociales\nExamen del estado mental\nExamen físico\nDiagnóstico diferencial",
    "manejo_previo": "Registrar abordaje realizado en primer nivel y respuesta.",
    "pasos_previos": "Evaluar salud física y mental de forma integral.\nRealizar examen físico y pruebas básicas cuando sea necesario.\nAbordar inicialmente en el EBAIS según adscripción.",
    "no_corresponde_o_destino_alterno": "Coordinar según red de salud mental y lineamientos institucionales vigentes.",
    "observaciones": "Fuente: Psiquiatría 2022.",
    "alertas": [],
    "fuente": [
      "Fuente: Psiquiatría 2022.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "psiquiatria_trastorno_bipolar",
    "especialidad": "Psiquiatría",
    "condicion": "Trastorno bipolar",
    "grupo_etario": "Adolescentes, adultos, embarazo/lactancia, edad avanzada",
    "prioridad": "Manía: urgencias; demás prioridad externa",
    "cie10_sugeridos": [
      "F32",
      "F33",
      "Z34"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Referir estado maníaco o depresivo; adolescentes; embarazo/lactancia; edad avanzada; fracaso terapéutico y síntomas >6 semanas.",
    "signos_alarma_urgencias": "Fase maníaca, riesgo suicida, patología dual, descompensación aguda.",
    "examenes_laboratorio": "Valorar tiroides, cardiovascular o renal.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Examen mental, evolución, tratamientos, consumo sustancias, comorbilidad médica.",
    "manejo_previo": "",
    "pasos_previos": "Diferencial con sustancias, demencia, enfermedad médica y riesgo suicida.",
    "no_corresponde_o_destino_alterno": "Emergencias ante manía aguda o riesgo.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Psiquiatría 2022",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "radiologia-reglas-generales-2021",
    "especialidad": "Radiología e Imágenes Médicas",
    "condicion": "Solicitud general de estudios del I al II nivel",
    "grupo_etario": "grupo: Todas",
    "prioridad": "Emergencia / Prioridad / A cupo",
    "cie10_sugeridos": [
      "Z34"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuando se requiera estudio de imágenes justificado por presunción diagnóstica clínica clara.",
    "signos_alarma_urgencias": "Toda patología aguda emergente y urgente debe tramitarse por Emergencias.",
    "examenes_laboratorio": "Resumen de exámenes de laboratorio que aporten información para el estudio según sospecha clínica",
    "gabinete_requerido": "Una boleta por cada estudio solicitado\nSolicitar el estudio ideal para el diagnóstico presuntivo",
    "requisitos_expediente": "Letra clara y legible\nSexo y edad del paciente\nResumen de historia clínica\nDiagnóstico clínico acorde con lo solicitado\nTratamiento previo y respuesta obtenida\nDatos claves como pérdida de peso, masas, no respuesta a tratamiento",
    "manejo_previo": "Indicar si hubo tratamiento previo y su respuesta.",
    "pasos_previos": "No repetir pruebas ya realizadas sin justificación.\nNo solicitar múltiples estudios simultáneos sin indicación.\nJustificar el estudio con presunción diagnóstica y datos clínicos mínimos.",
    "no_corresponde_o_destino_alterno": "Urgencias para torsión testicular, embarazo ectópico, apendicitis, colecistitis y otras urgencias agudas.",
    "observaciones": "Las boletas sin información suficiente pueden devolverse para aclarar o corregir. Fuente: LT.GM.DDSS.AAIP.280421.",
    "alertas": [],
    "fuente": [
      "Las boletas sin información suficiente pueden devolverse para aclarar o corregir. Fuente: LT.GM.DDSS.AAIP.280421.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia-circuncision",
    "especialidad": "Urología",
    "condicion": "Circuncisión por factores de riesgo de cáncer de pene",
    "grupo_etario": "grupo: Según clínica",
    "prioridad": "Cupo",
    "cie10_sugeridos": [
      "E11"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Pacientes con fimosis, parafimosis, mala higiene con esmegma, papilomatosis peneana o balanitis a repetición.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Factores de riesgo identificados",
    "manejo_previo": "",
    "pasos_previos": "Valorar comorbilidades como diabetes mellitus y otros factores de riesgo.",
    "no_corresponde_o_destino_alterno": "Continuar manejo local y vigilancia si no reúne criterios claros.",
    "observaciones": "Fuente: Urología 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: Urología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia-cancer-prostata",
    "especialidad": "Urología",
    "condicion": "Cáncer de próstata sospechado",
    "grupo_etario": "grupo: Adultos",
    "prioridad": "Referencia",
    "cie10_sugeridos": [
      "N40",
      "C61"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Tacto rectal anormal y APE mayor de 3, verificando que cumplió requisitos para el examen.\nTacto rectal normal y APE mayor de 3 tras descartar factores médicos que alteran el APE.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "APE y razón PSA libre\nPFR\nEGO",
    "gabinete_requerido": "",
    "requisitos_expediente": "Resultado de tacto rectal\nResultados de APE\nFactores descartados que puedan alterar el APE",
    "manejo_previo": "",
    "pasos_previos": "Tamizar con tacto rectal y antígeno prostático.",
    "no_corresponde_o_destino_alterno": "Continuar tamizaje y seguimiento según riesgo clínico.",
    "observaciones": "Mayor riesgo en raza negra, mayores de 50 años y antecedente heredofamiliar de primera línea. Fuente: Urología 2021.",
    "alertas": [],
    "fuente": [
      "Mayor riesgo en raza negra, mayores de 50 años y antecedente heredofamiliar de primera línea. Fuente: Urología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia_epididimitis_orquitis_aguda",
    "especialidad": "Urología",
    "condicion": "Epididimitis y orquitis aguda",
    "grupo_etario": "Adultos y jóvenes",
    "prioridad": "Urgencias",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Todo caso de epididimitis y orquitis aguda debe referirse al servicio de urgencias.",
    "signos_alarma_urgencias": "Dolor y aumento de volumen escrotal agudo con sospecha infecciosa.",
    "examenes_laboratorio": "No requiere exámenes previos según el lineamiento en este punto.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Descripción clínica del cuadro agudo.",
    "manejo_previo": "",
    "pasos_previos": "Canalización inmediata a urgencias.",
    "no_corresponde_o_destino_alterno": "Urgencias.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Urología 2021",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia_hpb_luts",
    "especialidad": "Urología",
    "condicion": "Hiperplasia prostática benigna con LUTS",
    "grupo_etario": "Adultos",
    "prioridad": "Cupo",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "I nivel / no referir de rutina",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      }
    ],
    "criterios_referencia": "Todo paciente con síntomas del tracto urinario inferior con IPSS entre 8 y 35.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "EGO; APE; tacto rectal; urocultivo; hemograma; PFR.",
    "gabinete_requerido": "US de vías urinarias deseable con grosor de pared vesical y residuo mayor a 50 cc.",
    "requisitos_expediente": "Escala de síntomas IPSS y tiempo de evolución; antecedente de gonorrea o trauma uretral por caída a horcajadas.",
    "manejo_previo": "",
    "pasos_previos": "Aplicar IPSS y tacto rectal.",
    "no_corresponde_o_destino_alterno": "No referir si fue hallazgo por US o tacto rectal en paciente sin síntomas prostáticos.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Urología 2021",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia_incontinencia_femenina",
    "especialidad": "Urología",
    "condicion": "Incontinencia urinaria femenina",
    "grupo_etario": "Mujer adulta",
    "prioridad": "Cupo",
    "cie10_sugeridos": [
      "N39.3",
      "N39.4"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Fuga urinaria de esfuerzo importante (3 o más protectores diarios); alteración de actividades básicas de vida diaria; incontinencia de urgencia para valoración con urodinamia.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Cistografía retrógrada deseable; urodinamia cuando corresponda.",
    "requisitos_expediente": "Repercusión sobre calidad de vida; examen físico ginecológico.",
    "manejo_previo": "",
    "pasos_previos": "Cuantificar protectores y repercusión funcional.",
    "no_corresponde_o_destino_alterno": "Prolapsos de órgano pélvico sin incontinencia: Ginecología.",
    "observaciones": "Aunque la cistografía no es obligatoria, suelen rechazar si no se aporta.",
    "alertas": [],
    "fuente": [
      "Urología 2021",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia_infertilidad",
    "especialidad": "Urología",
    "condicion": "Infertilidad masculina",
    "grupo_etario": "Adultos",
    "prioridad": "Cupo",
    "cie10_sugeridos": [
      "Z34",
      "N97"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Pareja con fracaso de conseguir un embarazo pese a mantener relaciones sexuales frecuentes por 1 año sin utilizar métodos anticonceptivos.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "Espermograma.",
    "gabinete_requerido": "Ultrasonido testicular.",
    "requisitos_expediente": "Debe evaluarse la infertilidad de origen femenino concomitantemente.",
    "manejo_previo": "",
    "pasos_previos": "Valorar de forma simultánea la infertilidad de origen femenino.",
    "no_corresponde_o_destino_alterno": "",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Urología 2021",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia-litiasis-renal-colico",
    "especialidad": "Urología",
    "condicion": "Litiasis renal y cólico renoureteral",
    "grupo_etario": "grupo: Adultos",
    "prioridad": "Cupo / según evolución",
    "cie10_sugeridos": [
      "N20"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Paciente con diagnóstico de litiasis urinaria que persiste con dolor tras valoración en emergencias.\nNo ha expulsado la piedra en 2 semanas.\nHa consultado 3 o más veces al servicio de emergencias.",
    "signos_alarma_urgencias": "Dolor incontrolable o complicación aguda según criterio clínico",
    "examenes_laboratorio": "",
    "gabinete_requerido": "",
    "requisitos_expediente": "Episodios en urgencias\nPersistencia del dolor\nTiempo sin expulsión del cálculo",
    "manejo_previo": "Manejo recibido en emergencias y primer nivel",
    "pasos_previos": "Confirmar diagnóstico de litiasis urinaria.",
    "no_corresponde_o_destino_alterno": "Urgencias si presenta complicación aguda.",
    "observaciones": "Fuente: Urología 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: Urología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia_orquialgia",
    "especialidad": "Urología",
    "condicion": "Orquialgia",
    "grupo_etario": "Adultos y jóvenes",
    "prioridad": "Cupo / urgencias",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Dolor testicular de más de 1 mes de evolución en consulta externa.",
    "signos_alarma_urgencias": "Toda orquialgia aguda.",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Ultrasonido escrotal.",
    "requisitos_expediente": "Examen físico de bolsa escrotal.",
    "manejo_previo": "",
    "pasos_previos": "Examinar bolsa escrotal y diferenciar agudo vs crónico.",
    "no_corresponde_o_destino_alterno": "Urgencias si orquialgia aguda.",
    "observaciones": "",
    "alertas": [],
    "fuente": [
      "Urología 2021",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia-patologia-escrotal",
    "especialidad": "Urología",
    "condicion": "Patología escrotal",
    "grupo_etario": "grupo: Adultos y jóvenes según patología",
    "prioridad": "Cupo / Urgencias",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Verde",
        "criterio": "Referencia programada con requisitos completos.",
        "decision": "II nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Consulta externa para hidrocele, quiste de epidídimo y varicocele.\nVaricocele en menor de 30 años: enviar con espermograma.",
    "signos_alarma_urgencias": "Torsión testicular\nTrauma escrotal\nOrquiepididimitis\nSospecha de cáncer testicular",
    "examenes_laboratorio": "",
    "gabinete_requerido": "Ultrasonido escrotal si está disponible\nEspermograma en varicocele menor de 30 años",
    "requisitos_expediente": "Examen físico de bolsa escrotal",
    "manejo_previo": "",
    "pasos_previos": "Anotar examen físico completo de escroto.\nToda orquialgia aguda referir a urgencias.",
    "no_corresponde_o_destino_alterno": "Urgencias para torsión, trauma, orquiepididimitis o sospecha de cáncer testicular.",
    "observaciones": "Fuente: Urología 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: Urología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia-prostatitis",
    "especialidad": "Urología",
    "condicion": "Prostatitis",
    "grupo_etario": "grupo: Adultos",
    "prioridad": "Urgencias si mala evolución",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Paciente que no mejora al tratamiento del primer nivel o presenta afectación del estado general.",
    "signos_alarma_urgencias": "Afectación al estado general",
    "examenes_laboratorio": "EGO\nUrocultivo\nHemoleucograma",
    "gabinete_requerido": "",
    "requisitos_expediente": "Tratamiento recibido en primer nivel\nEvolución clínica\nEstado general actual",
    "manejo_previo": "Tratamiento empírico inicial en primer nivel según lineamiento",
    "pasos_previos": "Realizar EGO, urocultivo y hemoleucograma.\nSi está grave o no mejora, enviar a urgencias para antibiótico IV.",
    "no_corresponde_o_destino_alterno": "Urgencias si hay deterioro clínico.",
    "observaciones": "Fuente: Urología 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: Urología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia-general-2021",
    "especialidad": "Urología",
    "condicion": "Referencia general a Urología",
    "grupo_etario": "grupo: Según patología urológica",
    "prioridad": "Cupo / Prioritaria / Urgencias",
    "cie10_sugeridos": [
      "Por definir según diagnóstico final"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Cuando el caso urológico haya agotado la capacidad resolutiva del primer nivel o cumpla criterios específicos de patología.",
    "signos_alarma_urgencias": "Orquialgia aguda\nTorsión testicular\nTrauma escrotal\nOrquiepididimitis\nSospecha de cáncer testicular\nProstatitis con afectación del estado general o no respuesta al manejo inicial",
    "examenes_laboratorio": "Adjuntar laboratorios según sea el caso",
    "gabinete_requerido": "Adjuntar gabinete efectuado según el caso\nUltrasonido original con copia en expediente cuando aplique",
    "requisitos_expediente": "Antecedentes heredofamiliares\nAntecedentes quirúrgicos\nExamen físico completo con énfasis en exploración urológica\nTacto rectal indispensable y su descripción cuando corresponda\nJustificación clara del motivo de referencia\nDiagnóstico claro o impresión diagnóstica\nPor qué se agotó la capacidad resolutiva del primer nivel",
    "manejo_previo": "Debe documentarse el manejo brindado en primer nivel.",
    "pasos_previos": "Adjuntar copias de laboratorios y gabinete.\nDejar copia del US en expediente y original para el paciente.\nComentar casos prioritarios con especialista o jefatura si no se logra localizarlo.",
    "no_corresponde_o_destino_alterno": "Urgencias para cuadros agudos; continuar en primer nivel si no cumple criterio específico.",
    "observaciones": "Fuente: Urología 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: Urología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia-sepsis-urinaria-repeticion",
    "especialidad": "Urología",
    "condicion": "Sepsis urinaria a repetición",
    "grupo_etario": "grupo: Adultos",
    "prioridad": "Cupo",
    "cie10_sugeridos": [
      "E11"
    ],
    "nivel_referencia_sugerido": "Emergencias / priorizar según red",
    "severidad": [
      {
        "nivel": "Azul",
        "criterio": "Manejo en I nivel / no referir si no hay alarma.",
        "decision": "I nivel"
      },
      {
        "nivel": "Rojo",
        "criterio": "Signos de alarma o condición aguda.",
        "decision": "Emergencias"
      }
    ],
    "criterios_referencia": "Infección recurrente confirmada por urocultivo que persiste pese a medidas preventivas e intervenciones del primer nivel.",
    "signos_alarma_urgencias": "Descompensación infecciosa aguda según criterio clínico",
    "examenes_laboratorio": "Hemograma\nGlicemia\nBUN\nCreatinina\nUrocultivo",
    "gabinete_requerido": "Ultrasonido de vías urinarias (requisito deseable)",
    "requisitos_expediente": "Urocultivos confirmatorios\nMedidas preventivas implementadas\nFactores de riesgo corregidos",
    "manejo_previo": "Micción cada 3 horas\nRopa íntima de algodón\nEvitar ropa ajustada y de tela gruesa\nMicción postcoital\nIngesta de al menos 2 litros de agua por día\nEstrógenos vaginales en postmenopáusica\nCorrección de estreñimiento\nTratamiento de focos vaginales\nTratar sobrepeso\nNormalizar glicemias en diabetes mellitus",
    "pasos_previos": "Implementar y documentar las medidas preventivas del primer nivel.",
    "no_corresponde_o_destino_alterno": "Continuar manejo en primer nivel si aún no se han cumplido medidas preventivas básicas.",
    "observaciones": "Fuente: Urología 2021.",
    "alertas": [],
    "fuente": [
      "Fuente: Urología 2021.",
      "Archivo combinado: criteria_data_expanded.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  },
  {
    "id": "urologia_cancer_prostata",
    "especialidad": "Urología",
    "condicion": "Sospecha de cáncer de próstata",
    "grupo_etario": "Adultos",
    "prioridad": "Referencia",
    "cie10_sugeridos": [
      "N40",
      "C61"
    ],
    "nivel_referencia_sugerido": "II nivel / consulta externa según red",
    "severidad": [
      {
        "nivel": "Por clasificar",
        "criterio": "Clasificar según severidad clínica.",
        "decision": "Validar"
      }
    ],
    "criterios_referencia": "Tacto rectal anormal y APE >3; o tacto rectal normal y APE >3 luego de descartar factores que alteran el APE.",
    "signos_alarma_urgencias": "",
    "examenes_laboratorio": "APE y razón PSA libre; PFR; EGO.",
    "gabinete_requerido": "",
    "requisitos_expediente": "Resultado de tacto rectal; resultados de APE; factores descartados que alteren el APE.",
    "manejo_previo": "",
    "pasos_previos": "Tamizar con tacto rectal y antígeno prostático.",
    "no_corresponde_o_destino_alterno": "Continuar tamizaje y seguimiento según riesgo clínico.",
    "observaciones": "Mayor riesgo en raza negra, mayores de 50 años y antecedente heredofamiliar de primera línea.",
    "alertas": [],
    "fuente": [
      "Urología 2021",
      "Archivo combinado: criteria-data.js"
    ],
    "clasificacion_motor": "especialidad_clinica_general"
  }
];