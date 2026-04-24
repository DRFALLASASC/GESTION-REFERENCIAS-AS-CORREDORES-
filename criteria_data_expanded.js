window.criteriaMaster = [
  {
    id: "cardio-consulta-valoracion-general-hcn-2021",
    especialidad: "Cardiología",
    condicion: "Valoración por cardiología de adultos",
    grupo_etario_exclusiones: { grupo: "Adultos", exclusiones: [] },
    prioridad: "Según tamizaje por cardiología",
    criterios_clinicos_referencia: [
      "Cuando el caso requiera valoración por cardiología de adultos según cuadro clínico y hallazgos.",
      "La referencia debe permitir priorización por el cardiólogo."
    ],
    signos_alarma_urgencias: [
      "Los cuadros agudos descompensados deben seguir la ruta de urgencias según criterio clínico."
    ],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: ["Electrocardiograma en físico obligatorio"],
    anotaciones_obligatorias_expediente_referencia: [
      "Datos personales del paciente",
      "Centro que refiere y médico que refiere",
      "Historia clínica completa",
      "Examen físico",
      "Subjetivo",
      "Objetivo",
      "Análisis: indicar por qué requiere la valoración",
      "Tratamientos y manejo del paciente",
      "Diagnóstico de envío"
    ],
    tratamientos_ya_intentados: ["Debe documentarse el manejo y tratamiento brindado previamente."],
    pasos_previos_antes_de_referir: [
      "Adjuntar electrocardiograma físico.",
      "Redactar referencia completa con historia, examen físico y análisis clínico."
    ],
    a_donde_referir_si_no_corresponde: "Definir según patología y nivel de complejidad; los cuadros agudos deben canalizarse por urgencias.",
    observaciones_y_fuente: "Requisitos de referencia a cardiología de adultos y procedimientos. Fuente: Protocolo Cardiología HCN y addendum 2021."
  },
  {
    id: "cardio-disnea-edema-probnp-hcn",
    especialidad: "Cardiología",
    condicion: "Disnea y edemas con sospecha de insuficiencia cardíaca",
    grupo_etario_exclusiones: { grupo: "Adultos", exclusiones: [] },
    prioridad: "Según cuadro clínico",
    criterios_clinicos_referencia: [
      "Paciente con disnea y sospecha de insuficiencia cardíaca crónica: solicitar NT-proBNP y considerar ecocardiograma si es mayor de 125 pg/ml.",
      "Paciente con disnea y sospecha de insuficiencia cardíaca aguda: solicitar NT-proBNP y considerar ecocardiograma si es mayor de 300 pg/ml.",
      "Debe reunir clínica, signos y NT-proBNP elevado para este criterio específico."
    ],
    signos_alarma_urgencias: ["Sospecha de insuficiencia cardíaca aguda descompensada según criterio clínico."],
    examenes_laboratorio_requeridos: ["NT-proBNP"],
    estudios_gabinete_requeridos: ["Ecocardiograma transtorácico cuando cumpla criterio de NT-proBNP"],
    anotaciones_obligatorias_expediente_referencia: [
      "Historia clínica completa",
      "Examen físico completo",
      "Electrocardiograma en físico",
      "Motivo clínico de la referencia"
    ],
    tratamientos_ya_intentados: ["Documentar manejo instaurado y respuesta clínica."],
    pasos_previos_antes_de_referir: [
      "Descartar otras causas de disnea si no cumple criterio clínico/NT-proBNP.",
      "Adjuntar electrocardiograma físico."
    ],
    a_donde_referir_si_no_corresponde: "Continuar estudio de otras causas de disnea según clínica.",
    observaciones_y_fuente: "Criterio específico de valoración de disnea y edemas en protocolo de cardiología HCN."
  },
  {
    id: "gastro-generales-2021",
    especialidad: "Gastroenterología",
    condicion: "Referencia general a gastroenterología desde I nivel",
    grupo_etario_exclusiones: {
      grupo: "Mayores de 13 años",
      exclusiones: ["Menores de 13 años", "Mujeres gestantes", "Personas en encamamiento prolongado"]
    },
    prioridad: "Urgente / Prioridad / A cupo",
    criterios_clinicos_referencia: [
      "Cuando la complejidad del cuadro requiera abordaje por gastroenterología y cumpla criterios específicos del lineamiento."
    ],
    signos_alarma_urgencias: [
      "Sangrado digestivo alto",
      "Sangrado digestivo bajo",
      "Dolor abdominal agudo",
      "Gastroenteritis aguda",
      "Enfermedad inflamatoria intestinal descompensada",
      "Obstrucción intestinal",
      "Pancreatitis aguda",
      "Encefalopatía hepática descompensada",
      "Ascitis grado 3 severa",
      "Sospecha de patología esofágica aguda"
    ],
    examenes_laboratorio_requeridos: [
      "Laboratorios pertinentes según patología",
      "Química sanguínea y hemograma no mayores de 3 meses",
      "Para hepatopatía: laboratorios actualizados no mayores a 6 meses"
    ],
    estudios_gabinete_requeridos: ["Estudios de gabinete solicitados según patología"],
    anotaciones_obligatorias_expediente_referencia: [
      "Nombre del centro de procedencia",
      "Nombre del médico que refiere y fecha",
      "Edad del usuario",
      "Antecedentes patológicos y no patológicos",
      "Sintomatología con tiempo de evolución",
      "Tratamiento recibido",
      "Examen físico completo dirigido",
      "Laboratorios",
      "Estudios de gabinete según patología"
    ],
    tratamientos_ya_intentados: ["Debe consignarse tratamiento recibido antes de la referencia."],
    pasos_previos_antes_de_referir: [
      "Verificar que no corresponda a una condición excluida del lineamiento.",
      "Adjuntar copia actualizada de laboratorios.",
      "Definir prioridad: urgencia, prioridad o cupo."
    ],
    a_donde_referir_si_no_corresponde: "Urgencias según red si es cuadro urgente; hernia hiatal mayor de 5 cm a Cirugía General; otras condiciones excluidas continúan en primer nivel o especialidad correspondiente.",
    observaciones_y_fuente: "No referir síndrome digestivo irritable sin signos de alarma, hemorroides, pancreatitis, masa epigástrica, entre otros excluidos expresamente. Fuente: LT.GM.DDSS-AAIP-06052021."
  },
  {
    id: "gastro-pirosis-reflujo-rutina",
    especialidad: "Gastroenterología",
    condicion: "Pirosis / reflujo (ERGE)",
    grupo_etario_exclusiones: { grupo: "Mayores de 13 años", exclusiones: ["Menores de 13 años", "Gestantes", "Encamamiento prolongado"] },
    prioridad: "Consulta externa prioridad",
    criterios_clinicos_referencia: [
      "Ardor o quemadura retroesternal.",
      "Presencia de contenido gástrico en boca o garganta.",
      "Referir a gastroscopía de rutina según criterio del lineamiento."
    ],
    signos_alarma_urgencias: [],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: ["Gastroscopía de rutina cuando corresponda"],
    anotaciones_obligatorias_expediente_referencia: ["Sintomatología y evolución clínica"],
    tratamientos_ya_intentados: ["Manejo médico en primer nivel según evolución clínica."],
    pasos_previos_antes_de_referir: ["Diferenciar esofagitis A/B versus C/D cuando exista estudio endoscópico."],
    a_donde_referir_si_no_corresponde: "Continuar manejo en primer nivel si no reúne criterios de referencia adicional.",
    observaciones_y_fuente: "Esofagitis C y D se refieren a consulta de gastroenterología; esofagitis A y B no ameritan control endoscópico, solo manejo en primer nivel. Fuente: Gastroenterología 2021."
  },
  {
    id: "gastro-disfagia",
    especialidad: "Gastroenterología",
    condicion: "Disfagia",
    grupo_etario_exclusiones: { grupo: "Mayores de 13 años", exclusiones: ["Menores de 13 años", "Gestantes", "Encamamiento prolongado"] },
    prioridad: "Consulta externa prioridad",
    criterios_clinicos_referencia: ["Dificultad al paso de alimentos por el esófago."],
    signos_alarma_urgencias: ["Patología esofágica aguda según red de urgencias cuando corresponda."],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: ["Aportar esofagograma si se refiere", "Gastroscopía con biopsias según evolución"],
    anotaciones_obligatorias_expediente_referencia: ["Descripción de la disfagia y evolución"],
    tratamientos_ya_intentados: [],
    pasos_previos_antes_de_referir: ["Adjuntar esofagograma si está disponible.", "Si gastroscopía con biopsias es negativa y persisten síntomas, referir a consulta de gastroenterología."],
    a_donde_referir_si_no_corresponde: "Urgencias si se sospecha patología esofágica aguda.",
    observaciones_y_fuente: "Fuente: Gastroenterología 2021."
  },
  {
    id: "gastro-dispepsia",
    especialidad: "Gastroenterología",
    condicion: "Síndrome dispéptico",
    grupo_etario_exclusiones: { grupo: "Mayores de 13 años", exclusiones: ["Menores de 13 años", "Gestantes", "Encamamiento prolongado"] },
    prioridad: "Consulta externa prioridad",
    criterios_clinicos_referencia: [
      "Disconfort abdominal alto, gastralgia o distensión.",
      "Referir según edad, signos de alarma y respuesta al tratamiento."
    ],
    signos_alarma_urgencias: ["Signos de alarma como anemia, masa palpable o pérdida de peso pueden acelerar referencia y estudio."],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: ["Gastroscopía si no hay respuesta en 3 meses al tratamiento médico o si hay signos de alarma"],
    anotaciones_obligatorias_expediente_referencia: ["Edad", "Presencia o ausencia de signos de alarma", "Tratamiento recibido y respuesta"],
    tratamientos_ya_intentados: ["Tratamiento médico en primer nivel por 3 meses cuando corresponda."],
    pasos_previos_antes_de_referir: [
      "Menores de 40 años sin signos de alarma: considerar tratamiento en primer nivel.",
      "Si no hay respuesta en 3 meses, solicitar gastroscopía.",
      "Referir todo paciente con signos de alarma sin endoscopia reciente.",
      "Mayores de 40 años sin signos de alarma: referir si no cuenta con endoscopia reciente de 3 años o menos."
    ],
    a_donde_referir_si_no_corresponde: "Continuar manejo en primer nivel cuando no reúna criterios de alarma o refractariedad.",
    observaciones_y_fuente: "Si la gastroscopía es negativa no amerita control. Fuente: Gastroenterología 2021."
  },
  {
    id: "oftalmo-referencia-general-hcn",
    especialidad: "Oftalmología",
    condicion: "Referencia general al Servicio de Oftalmología del Hospital Ciudad Neily",
    grupo_etario_exclusiones: { grupo: "Todas las edades según patología", exclusiones: [] },
    prioridad: "Según patología y agudeza visual",
    criterios_clinicos_referencia: ["Cuando el cuadro cumpla criterios específicos oftalmológicos y la referencia contenga información mínima completa."],
    signos_alarma_urgencias: ["Pérdida súbita visual confirmada por toma de agudeza visual", "Glaucoma agudo", "Trauma ocular con sospecha de perforación ocular"],
    examenes_laboratorio_requeridos: ["Según condición específica"],
    estudios_gabinete_requeridos: ["Agudeza visual obligatoria", "Reflejo rojo en menores cuando aplique"],
    anotaciones_obligatorias_expediente_referencia: [
      "Agudeza visual",
      "Historia familiar de padecimientos oculares importantes",
      "Antecedentes personales patológicos",
      "Antecedentes quirúrgicos oculares previos",
      "Tiempo de evolución",
      "Síntomas oculares y visuales"
    ],
    tratamientos_ya_intentados: ["Registrar manejo previo cuando corresponda."],
    pasos_previos_antes_de_referir: [
      "Tomar agudeza visual antes de referir.",
      "Evitar referencias duplicadas si el paciente ya tiene control en oftalmología, salvo cambio abrupto de visión.",
      "Canalizar primero a Optometría los defectos refractivos y presbicia cuando corresponda."
    ],
    a_donde_referir_si_no_corresponde: "Optometría en presbicia, miopía, hipermetropía y astigmatismo sin criterio oftalmológico inicial; Emergencias ante pérdida visual súbita o trauma ocular perforante.",
    observaciones_y_fuente: "Fuente: Protocolo Oftalmología HCN."
  },
  {
    id: "oftalmo-pterigion",
    especialidad: "Oftalmología",
    condicion: "Pterigión",
    grupo_etario_exclusiones: { grupo: "Adultos", exclusiones: [] },
    prioridad: "Electiva",
    criterios_clinicos_referencia: ["Pterigión con invasión corneal mayor a 2 mm en paciente que desea valoración quirúrgica."],
    signos_alarma_urgencias: [],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: ["Agudeza visual"],
    anotaciones_obligatorias_expediente_referencia: ["Agudeza visual", "Tiempo de evolución", "Síntomas actuales", "Deseo del paciente de operarse"],
    tratamientos_ya_intentados: ["Lágrimas artificiales 1 gota de 4 a 6 veces al día", "Protección solar"],
    pasos_previos_antes_de_referir: ["Confirmar si el paciente desea cirugía.", "Manejar en primer nivel si no desea cirugía."],
    a_donde_referir_si_no_corresponde: "Continuar manejo en primer nivel si no desea cirugía.",
    observaciones_y_fuente: "Fuente: Oftalmología HCN."
  },
  {
    id: "radiologia-reglas-generales-2021",
    especialidad: "Radiología e Imágenes Médicas",
    condicion: "Solicitud general de estudios del I al II nivel",
    grupo_etario_exclusiones: { grupo: "Todas", exclusiones: [] },
    prioridad: "Emergencia / Prioridad / A cupo",
    criterios_clinicos_referencia: ["Cuando se requiera estudio de imágenes justificado por presunción diagnóstica clínica clara."],
    signos_alarma_urgencias: ["Toda patología aguda emergente y urgente debe tramitarse por Emergencias."],
    examenes_laboratorio_requeridos: ["Resumen de exámenes de laboratorio que aporten información para el estudio según sospecha clínica"],
    estudios_gabinete_requeridos: ["Una boleta por cada estudio solicitado", "Solicitar el estudio ideal para el diagnóstico presuntivo"],
    anotaciones_obligatorias_expediente_referencia: [
      "Letra clara y legible",
      "Sexo y edad del paciente",
      "Resumen de historia clínica",
      "Diagnóstico clínico acorde con lo solicitado",
      "Tratamiento previo y respuesta obtenida",
      "Datos claves como pérdida de peso, masas, no respuesta a tratamiento"
    ],
    tratamientos_ya_intentados: ["Indicar si hubo tratamiento previo y su respuesta."],
    pasos_previos_antes_de_referir: [
      "No repetir pruebas ya realizadas sin justificación.",
      "No solicitar múltiples estudios simultáneos sin indicación.",
      "Justificar el estudio con presunción diagnóstica y datos clínicos mínimos."
    ],
    a_donde_referir_si_no_corresponde: "Urgencias para torsión testicular, embarazo ectópico, apendicitis, colecistitis y otras urgencias agudas.",
    observaciones_y_fuente: "Las boletas sin información suficiente pueden devolverse para aclarar o corregir. Fuente: LT.GM.DDSS.AAIP.280421."
  },
  {
    id: "orl-general-2021",
    especialidad: "Otorrinolaringología",
    condicion: "Referencia general a ORL",
    grupo_etario_exclusiones: { grupo: "Mayores de 13 años", exclusiones: ["Menores de 13 años", "Mujeres gestantes", "Personas en encamamiento prolongado"] },
    prioridad: "Urgente / Grado 1 / Grado 2 / Grado 3",
    criterios_clinicos_referencia: ["Cuando el caso requiera tratamiento médico o quirúrgico especializado por ORL y cumpla criterios específicos."],
    signos_alarma_urgencias: ["Absceso periamigdalino y otros cuadros catalogados como urgencias"],
    examenes_laboratorio_requeridos: ["Según patología; p. ej. hemograma y función renal en absceso periamigdalino en contexto de urgencias"],
    estudios_gabinete_requeridos: ["Según condición específica"],
    anotaciones_obligatorias_expediente_referencia: [
      "Nombre del centro de procedencia, médico que refiere y fecha",
      "Ficha de identificación, edad, estado civil, condición laboral y escolaridad",
      "Antecedentes patológicos y no patológicos",
      "Sintomatología, tiempo de evolución y tratamiento recibido",
      "Antecedentes heredofamiliares",
      "Antecedentes quirúrgicos",
      "Examen físico dirigido de oídos, nariz, cavidad oral, orofaringe y cuello",
      "Justificación clara del motivo de referencia y si es para tratamiento médico o quirúrgico",
      "Nombre, dosis y tiempo de los tratamientos ya utilizados"
    ],
    tratamientos_ya_intentados: ["Deben consignarse de forma detallada nombres, dosis y tiempo."],
    pasos_previos_antes_de_referir: [
      "Verificar que el paciente no esté excluido por edad, gestación o encamamiento prolongado.",
      "Registrar condiciones de vulnerabilidad, etnia, idioma y acceso geográfico si aplican."
    ],
    a_donde_referir_si_no_corresponde: "Definir según red y condición clínica; urgencias cuando aplique.",
    observaciones_y_fuente: "Fuente: ORL 2021."
  },
  {
    id: "orl-absceso-periamigdalino",
    especialidad: "Otorrinolaringología",
    condicion: "Absceso periamigdalino",
    grupo_etario_exclusiones: { grupo: "Mayores de 13 años", exclusiones: ["Menores de 13 años", "Gestantes", "Encamamiento prolongado"] },
    prioridad: "Grado 1 / urgencias",
    criterios_clinicos_referencia: ["Todos los casos deben referirse al servicio de urgencias."],
    signos_alarma_urgencias: ["Trismus", "Abultamiento de paladar blando", "Desplazamiento contralateral de úvula y tejidos"],
    examenes_laboratorio_requeridos: ["Hemograma", "Pruebas de función renal en contexto de urgencias"],
    estudios_gabinete_requeridos: [],
    anotaciones_obligatorias_expediente_referencia: ["Descripción clínica dirigida de la orofaringe y estado general"],
    tratamientos_ya_intentados: [],
    pasos_previos_antes_de_referir: ["Diferenciar de amigdalitis aguda o flegmonosa."],
    a_donde_referir_si_no_corresponde: "Servicio de urgencias.",
    observaciones_y_fuente: "Al palpar pueden sentirse fluctuaciones o crépitos, no solo induración. Fuente: ORL 2021."
  },
  {
    id: "orl-amigdalitis-cronica",
    especialidad: "Otorrinolaringología",
    condicion: "Amigdalitis crónica",
    grupo_etario_exclusiones: { grupo: "Mayores de 13 años", exclusiones: ["Menores de 13 años", "Gestantes", "Encamamiento prolongado"] },
    prioridad: "Según tabla ORL",
    criterios_clinicos_referencia: [
      "Más de 7 episodios en 1 año.",
      "5 episodios por año en 2 años.",
      "3 episodios por año en 3 años.",
      "Todos los casos con obstrucción nasal."
    ],
    signos_alarma_urgencias: [],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: [],
    anotaciones_obligatorias_expediente_referencia: ["Número de episodios por año", "Tiempo de evolución", "Tratamientos previos"],
    tratamientos_ya_intentados: ["Tratamiento médico previo documentado."],
    pasos_previos_antes_de_referir: ["Documentar frecuencia real de episodios."],
    a_donde_referir_si_no_corresponde: "Continuar manejo en primer nivel si no cumple criterio de recurrencia o obstrucción.",
    observaciones_y_fuente: "Fuente: ORL 2021."
  },
  {
    id: "neurologia-cefalea-general-2022",
    especialidad: "Neurología",
    condicion: "Cefaleas en I y II nivel",
    grupo_etario_exclusiones: { grupo: "Todas según abordaje clínico", exclusiones: [] },
    prioridad: "Según severidad y estado clínico",
    criterios_clinicos_referencia: ["Cuando la cefalea no sea resoluble en el primer nivel o exista duda diagnóstica/terapéutica que amerite evaluación neurológica."],
    signos_alarma_urgencias: ["Compromiso hemodinámico, síntomas severos o necesidad de III nivel según estado clínico"],
    examenes_laboratorio_requeridos: ["Según criterio clínico y comorbilidades"],
    estudios_gabinete_requeridos: ["Según algoritmo y necesidad diagnóstica"],
    anotaciones_obligatorias_expediente_referencia: ["Comorbilidades", "Estado hemodinámico", "Síntomas", "Tolerancia", "Diagnóstico presuntivo"],
    tratamientos_ya_intentados: ["Registrar manejo estandarizado realizado en primer nivel."],
    pasos_previos_antes_de_referir: ["Aplicar estandarización de atención de cefalea en primer nivel.", "Definir si el caso corresponde a II o III nivel según estado clínico."],
    a_donde_referir_si_no_corresponde: "Continuidad en primer nivel si es resoluble; III nivel si la condición clínica lo requiere.",
    observaciones_y_fuente: "Fuente: LT.GM.DDSS.AAIP.140522."
  },
  {
    id: "psiquiatria-general-2022",
    especialidad: "Psiquiatría",
    condicion: "Referencia general a Psiquiatría",
    grupo_etario_exclusiones: { grupo: "I y II nivel según lineamiento", exclusiones: [] },
    prioridad: "Según cuadro clínico",
    criterios_clinicos_referencia: ["Cuando la persona presente patología psiquiátrica que requiera abordaje especializado tras evaluación integral en EBAIS."],
    signos_alarma_urgencias: ["Descompensación mental aguda según lineamientos temporales y criterio clínico"],
    examenes_laboratorio_requeridos: ["Pruebas básicas de laboratorio según sea necesario para descartar causas orgánicas"],
    estudios_gabinete_requeridos: ["Según criterio clínico"],
    anotaciones_obligatorias_expediente_referencia: [
      "Motivo de consulta",
      "Historia clínica completa",
      "Antecedentes de salud física",
      "Antecedentes de trastornos mentales, neurológicos o por consumo de sustancias",
      "Antecedentes familiares",
      "Antecedentes psicosociales",
      "Examen del estado mental",
      "Examen físico",
      "Diagnóstico diferencial"
    ],
    tratamientos_ya_intentados: ["Registrar abordaje realizado en primer nivel y respuesta."],
    pasos_previos_antes_de_referir: ["Evaluar salud física y mental de forma integral.", "Realizar examen físico y pruebas básicas cuando sea necesario.", "Abordar inicialmente en el EBAIS según adscripción."],
    a_donde_referir_si_no_corresponde: "Coordinar según red de salud mental y lineamientos institucionales vigentes.",
    observaciones_y_fuente: "Fuente: Psiquiatría 2022."
  },
  {
    id: "psicologia-general-2024",
    especialidad: "Psicología",
    condicion: "Referencia y contrarreferencia a Psicología",
    grupo_etario_exclusiones: { grupo: "Tres niveles de atención", exclusiones: [] },
    prioridad: "Cita a cupo / cita a prioridad / urgencia si descompensación aguda",
    criterios_clinicos_referencia: ["Debe mediar referencia para otorgar caso nuevo en psicología.", "La atención psicológica se organiza a partir del abordaje médico y la ruta de referencia correspondiente."],
    signos_alarma_urgencias: ["Casos con peligro de inminente riesgo y alta letalidad por descompensación aguda de su condición de salud"],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: [],
    anotaciones_obligatorias_expediente_referencia: ["Motivo de referencia claramente definido", "Especialidad o servicio al que está siendo referido el usuario", "Datos suficientes para programación en consulta externa"],
    tratamientos_ya_intentados: ["Según abordaje previo del caso y ruta asistencial."],
    pasos_previos_antes_de_referir: ["Definir si corresponde cita a cupo o cita a prioridad.", "Alinear la referencia con el modelo de atención y la ruta médica previa."],
    a_donde_referir_si_no_corresponde: "Otra disciplina o especialidad del mismo establecimiento o de otro centro según referencia interna o externa.",
    observaciones_y_fuente: "Fuente: Psicología 2024."
  },
  {
    id: "urologia-general-2021",
    especialidad: "Urología",
    condicion: "Referencia general a Urología",
    grupo_etario_exclusiones: { grupo: "Según patología urológica", exclusiones: [] },
    prioridad: "Cupo / Prioritaria / Urgencias",
    criterios_clinicos_referencia: ["Cuando el caso urológico haya agotado la capacidad resolutiva del primer nivel o cumpla criterios específicos de patología."],
    signos_alarma_urgencias: ["Orquialgia aguda", "Torsión testicular", "Trauma escrotal", "Orquiepididimitis", "Sospecha de cáncer testicular", "Prostatitis con afectación del estado general o no respuesta al manejo inicial"],
    examenes_laboratorio_requeridos: ["Adjuntar laboratorios según sea el caso"],
    estudios_gabinete_requeridos: ["Adjuntar gabinete efectuado según el caso", "Ultrasonido original con copia en expediente cuando aplique"],
    anotaciones_obligatorias_expediente_referencia: [
      "Antecedentes heredofamiliares",
      "Antecedentes quirúrgicos",
      "Examen físico completo con énfasis en exploración urológica",
      "Tacto rectal indispensable y su descripción cuando corresponda",
      "Justificación clara del motivo de referencia",
      "Diagnóstico claro o impresión diagnóstica",
      "Por qué se agotó la capacidad resolutiva del primer nivel"
    ],
    tratamientos_ya_intentados: ["Debe documentarse el manejo brindado en primer nivel."],
    pasos_previos_antes_de_referir: ["Adjuntar copias de laboratorios y gabinete.", "Dejar copia del US en expediente y original para el paciente.", "Comentar casos prioritarios con especialista o jefatura si no se logra localizarlo."],
    a_donde_referir_si_no_corresponde: "Urgencias para cuadros agudos; continuar en primer nivel si no cumple criterio específico.",
    observaciones_y_fuente: "Fuente: Urología 2021."
  },
  {
    id: "urologia-cancer-prostata",
    especialidad: "Urología",
    condicion: "Cáncer de próstata sospechado",
    grupo_etario_exclusiones: { grupo: "Adultos", exclusiones: [] },
    prioridad: "Referencia",
    criterios_clinicos_referencia: [
      "Tacto rectal anormal y APE mayor de 3, verificando que cumplió requisitos para el examen.",
      "Tacto rectal normal y APE mayor de 3 tras descartar factores médicos que alteran el APE."
    ],
    signos_alarma_urgencias: [],
    examenes_laboratorio_requeridos: ["APE y razón PSA libre", "PFR", "EGO"],
    estudios_gabinete_requeridos: [],
    anotaciones_obligatorias_expediente_referencia: ["Resultado de tacto rectal", "Resultados de APE", "Factores descartados que puedan alterar el APE"],
    tratamientos_ya_intentados: [],
    pasos_previos_antes_de_referir: ["Tamizar con tacto rectal y antígeno prostático."],
    a_donde_referir_si_no_corresponde: "Continuar tamizaje y seguimiento según riesgo clínico.",
    observaciones_y_fuente: "Mayor riesgo en raza negra, mayores de 50 años y antecedente heredofamiliar de primera línea. Fuente: Urología 2021."
  },
  {
    id: "urologia-circuncision",
    especialidad: "Urología",
    condicion: "Circuncisión por factores de riesgo de cáncer de pene",
    grupo_etario_exclusiones: { grupo: "Según clínica", exclusiones: [] },
    prioridad: "Cupo",
    criterios_clinicos_referencia: ["Pacientes con fimosis, parafimosis, mala higiene con esmegma, papilomatosis peneana o balanitis a repetición."],
    signos_alarma_urgencias: [],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: [],
    anotaciones_obligatorias_expediente_referencia: ["Factores de riesgo identificados"],
    tratamientos_ya_intentados: [],
    pasos_previos_antes_de_referir: ["Valorar comorbilidades como diabetes mellitus y otros factores de riesgo."],
    a_donde_referir_si_no_corresponde: "Continuar manejo local y vigilancia si no reúne criterios claros.",
    observaciones_y_fuente: "Fuente: Urología 2021."
  },
  {
    id: "urologia-litiasis-renal-colico",
    especialidad: "Urología",
    condicion: "Litiasis renal y cólico renoureteral",
    grupo_etario_exclusiones: { grupo: "Adultos", exclusiones: [] },
    prioridad: "Cupo / según evolución",
    criterios_clinicos_referencia: [
      "Paciente con diagnóstico de litiasis urinaria que persiste con dolor tras valoración en emergencias.",
      "No ha expulsado la piedra en 2 semanas.",
      "Ha consultado 3 o más veces al servicio de emergencias."
    ],
    signos_alarma_urgencias: ["Dolor incontrolable o complicación aguda según criterio clínico"],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: [],
    anotaciones_obligatorias_expediente_referencia: ["Episodios en urgencias", "Persistencia del dolor", "Tiempo sin expulsión del cálculo"],
    tratamientos_ya_intentados: ["Manejo recibido en emergencias y primer nivel"],
    pasos_previos_antes_de_referir: ["Confirmar diagnóstico de litiasis urinaria."],
    a_donde_referir_si_no_corresponde: "Urgencias si presenta complicación aguda.",
    observaciones_y_fuente: "Fuente: Urología 2021."
  },
  {
    id: "urologia-sepsis-urinaria-repeticion",
    especialidad: "Urología",
    condicion: "Sepsis urinaria a repetición",
    grupo_etario_exclusiones: { grupo: "Adultos", exclusiones: [] },
    prioridad: "Cupo",
    criterios_clinicos_referencia: ["Infección recurrente confirmada por urocultivo que persiste pese a medidas preventivas e intervenciones del primer nivel."],
    signos_alarma_urgencias: ["Descompensación infecciosa aguda según criterio clínico"],
    examenes_laboratorio_requeridos: ["Hemograma", "Glicemia", "BUN", "Creatinina", "Urocultivo"],
    estudios_gabinete_requeridos: ["Ultrasonido de vías urinarias (requisito deseable)"],
    anotaciones_obligatorias_expediente_referencia: ["Urocultivos confirmatorios", "Medidas preventivas implementadas", "Factores de riesgo corregidos"],
    tratamientos_ya_intentados: [
      "Micción cada 3 horas",
      "Ropa íntima de algodón",
      "Evitar ropa ajustada y de tela gruesa",
      "Micción postcoital",
      "Ingesta de al menos 2 litros de agua por día",
      "Estrógenos vaginales en postmenopáusica",
      "Corrección de estreñimiento",
      "Tratamiento de focos vaginales",
      "Tratar sobrepeso",
      "Normalizar glicemias en diabetes mellitus"
    ],
    pasos_previos_antes_de_referir: ["Implementar y documentar las medidas preventivas del primer nivel."],
    a_donde_referir_si_no_corresponde: "Continuar manejo en primer nivel si aún no se han cumplido medidas preventivas básicas.",
    observaciones_y_fuente: "Fuente: Urología 2021."
  },
  {
    id: "urologia-prostatitis",
    especialidad: "Urología",
    condicion: "Prostatitis",
    grupo_etario_exclusiones: { grupo: "Adultos", exclusiones: [] },
    prioridad: "Urgencias si mala evolución",
    criterios_clinicos_referencia: ["Paciente que no mejora al tratamiento del primer nivel o presenta afectación del estado general."],
    signos_alarma_urgencias: ["Afectación al estado general"],
    examenes_laboratorio_requeridos: ["EGO", "Urocultivo", "Hemoleucograma"],
    estudios_gabinete_requeridos: [],
    anotaciones_obligatorias_expediente_referencia: ["Tratamiento recibido en primer nivel", "Evolución clínica", "Estado general actual"],
    tratamientos_ya_intentados: ["Tratamiento empírico inicial en primer nivel según lineamiento"],
    pasos_previos_antes_de_referir: ["Realizar EGO, urocultivo y hemoleucograma.", "Si está grave o no mejora, enviar a urgencias para antibiótico IV."],
    a_donde_referir_si_no_corresponde: "Urgencias si hay deterioro clínico.",
    observaciones_y_fuente: "Fuente: Urología 2021."
  },
  {
    id: "urologia-patologia-escrotal",
    especialidad: "Urología",
    condicion: "Patología escrotal",
    grupo_etario_exclusiones: { grupo: "Adultos y jóvenes según patología", exclusiones: [] },
    prioridad: "Cupo / Urgencias",
    criterios_clinicos_referencia: [
      "Consulta externa para hidrocele, quiste de epidídimo y varicocele.",
      "Varicocele en menor de 30 años: enviar con espermograma."
    ],
    signos_alarma_urgencias: ["Torsión testicular", "Trauma escrotal", "Orquiepididimitis", "Sospecha de cáncer testicular"],
    examenes_laboratorio_requeridos: [],
    estudios_gabinete_requeridos: ["Ultrasonido escrotal si está disponible", "Espermograma en varicocele menor de 30 años"],
    anotaciones_obligatorias_expediente_referencia: ["Examen físico de bolsa escrotal"],
    tratamientos_ya_intentados: [],
    pasos_previos_antes_de_referir: ["Anotar examen físico completo de escroto.", "Toda orquialgia aguda referir a urgencias."],
    a_donde_referir_si_no_corresponde: "Urgencias para torsión, trauma, orquiepididimitis o sospecha de cáncer testicular.",
    observaciones_y_fuente: "Fuente: Urología 2021."
  },
  {
    id: "paliativos-dolor-cronico-dificil-manejo",
    especialidad: "Medicina Paliativa y Control del Dolor",
    condicion: "Dolor crónico de difícil manejo",
    grupo_etario_exclusiones: { grupo: "Según criterio clínico", exclusiones: [] },
    prioridad: "Cupo",
    criterios_clinicos_referencia: [
      "Documentos al día y adscripción correcta.",
      "Diagnóstico claramente definido por la especialidad correspondiente.",
      "Fracaso del manejo farmacológico y no farmacológico disponible por el médico tratante."
    ],
    signos_alarma_urgencias: [],
    examenes_laboratorio_requeridos: ["Hemograma y función renal menor a 6 meses"],
    estudios_gabinete_requeridos: ["Resultados de estudios diagnósticos que sustenten la etiología: RX, TAC, RMN, velocidad de conducción nerviosa, US, etc."],
    anotaciones_obligatorias_expediente_referencia: ["Letra legible", "Diagnóstico definido", "Adscripción al centro correspondiente"],
    tratamientos_ya_intentados: ["Nombre", "Dosis", "Tiempo de uso", "Adherencia terapéutica", "Efectos secundarios o adversos", "Contraindicaciones", "Justificación del fallo terapéutico"],
    pasos_previos_antes_de_referir: ["Acreditar fracaso de terapias farmacológicas y no farmacológicas disponibles."],
    a_donde_referir_si_no_corresponde: "Continuar manejo por médico tratante o especialidad de origen hasta cumplir criterios.",
    observaciones_y_fuente: "Referencia por especialista en medicina paliativa o médico tratante de enfermedad dolorosa crónica cuando cumpla criterios. Fuente: Consolidado Cuidados Paliativos CCSS."
  },
  {
    id: "paliativos-enfermedad-oncologica",
    especialidad: "Medicina Paliativa y Control del Dolor",
    condicion: "Paciente con enfermedad oncológica",
    grupo_etario_exclusiones: { grupo: "Oncológicos según condición clínica", exclusiones: [] },
    prioridad: "Consulta externa con prioridad",
    criterios_clinicos_referencia: [
      "Diagnóstico histológico confirmado o diagnóstico clínico cuando no será estudiado por mala condición clínica.",
      "Estadiaje clínico.",
      "Intención de tratamiento curativo o paliativo."
    ],
    signos_alarma_urgencias: ["Necesidad de procedimiento intervencionista según especialista"],
    examenes_laboratorio_requeridos: ["Hemograma completo", "Pruebas de coagulación", "Pruebas de función renal", "PFH"],
    estudios_gabinete_requeridos: ["Estudios que confirmen estadiaje clínico"],
    anotaciones_obligatorias_expediente_referencia: ["ECOG", "Plan de tratamiento oncológico", "Definir si el paciente conoce su diagnóstico y pronóstico"],
    tratamientos_ya_intentados: ["Plan oncológico: cirugía, radioterapia o quimioterapia"],
    pasos_previos_antes_de_referir: ["Completar estadiaje y definir intención terapéutica."],
    a_donde_referir_si_no_corresponde: "Oncología médica, quirúrgica, ginecología oncológica, radioterapia o medicina paliativa según condición y red.",
    observaciones_y_fuente: "Todo paciente con patología oncológica puede ser atendido en unidad de control del dolor y cuidados paliativos. Fuente: Consolidado Cuidados Paliativos CCSS."
  }
];