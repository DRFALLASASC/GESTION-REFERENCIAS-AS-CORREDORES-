window.RefiereCREngine=(()=>{const norm=v=>(v??"").toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");const has=(t,arr)=>arr.some(x=>t.includes(norm(x)));const urgent=["emergencias","emergencia","urgente","urgencia","shock","sepsis","anuria","hematemesis","melena","convulsión","convulsion","torsión","torsion","cauda equina","dolor torácico","dolor toracico","ictus","déficit neurológico","deficit neurologico","pérdida súbita","perdida súbita","fractura expuesta","inestabilidad hemodinámica"];const noRef=["no referir","no requiere","no amerita","manejo en primer nivel","i nivel","atención primaria","atencion primaria","manejo local","optometría","optometria"];const mf=["medicina familiar","resistente","difícil manejo","dificil manejo","descontrolada","complejidad intermedia","persistente pese a manejo"];const high=["iii nivel","tercer nivel","alta complejidad","trasplante","oncología","oncologia","cáncer confirmado","cancer confirmado"];function text(i){return norm(JSON.stringify(i))}function classify(i){const t=text(i),lvl=norm(i.nivel_referencia_sugerido),prio=norm(i.prioridad);if(has(t,urgent)||has(lvl,["emergencias"])||has(prio,["urgencias","emergencias","urgente"]))return{color:"rojo",decision:"Emergencias",ruta:"Emergencias",urgent:true,avoidable:false,message:"Caso con criterios de alarma. No gestionar como consulta externa ordinaria."};if(has(t,noRef)||has(lvl,["i nivel"]))return{color:"azul",decision:"I nivel / No referir de rutina",ruta:"I nivel",urgent:false,avoidable:true,message:"Puede resolverse en primer nivel o requiere completar manejo local."};if(has(t,mf)||has(lvl,["medicina familiar"]))return{color:"naranja",decision:"Medicina Familiar / II nivel",ruta:"Medicina Familiar",urgent:false,avoidable:false,message:"Caso de complejidad intermedia: valorar Medicina Familiar como nivel resolutivo."};if(has(t,high)||has(lvl,["iii","alta complejidad"]))return{color:"morado",decision:"III nivel / alta complejidad",ruta:"III nivel",urgent:false,avoidable:false,message:"Caso de alta complejidad; escalar según red."};return{color:"verde",decision:"II nivel / consulta externa",ruta:"II nivel",urgent:false,avoidable:false,message:"Referencia programada con requisitos completos."}}function severity(i){return i.severidad?.length?i.severidad:[{nivel:"Por clasificar",criterio:"Clasificar según clínica, funcionalidad y evolución.",decision:"Validar"}]}function cie10(i){return i.cie10_sugeridos?.length?i.cie10_sugeridos:["Por definir según diagnóstico final"]}function checklist(i){let l=["Motivo de referencia claro","Evolución y examen físico dirigido","Diagnóstico presuntivo","Manejo previo documentado si aplica"];if(i.examenes_laboratorio)l.push("Laboratorios requeridos disponibles o justificados");if(i.gabinete_requerido)l.push("Estudios de gabinete disponibles o justificados");if(i.requisitos_expediente)l.push("Requisitos/anotaciones obligatorias del expediente");const e=norm(i.especialidad);if(e.includes("oftalm"))l.push("Agudeza visual registrada");if(e.includes("nutric"))l.push("Peso, talla, IMC/indicador pediátrico y bioquímica pertinente");if(e.includes("gastro"))l.push("Signos de alarma digestivos y estudios previos según patología");if(e.includes("urolog"))l.push("EGO/urocultivo/función renal e imagen si aplica");if(e.includes("cardio"))l.push("Electrocardiograma adjunto o justificado");if(e.includes("pediatr"))l.push("Curva de crecimiento / edad / signos de alarma documentados");if(e.includes("medicina familiar"))l.push("Capacidad resolutiva del I nivel agotada y justificada");return[...new Set(l)]}function alerts(i,done,total){const c=classify(i),t=text(i);let a=[];if(c.urgent)a.push({nivel:"critica",color:"rojo",mensaje:"Derivar a Emergencias según criterios de alarma."});if(c.avoidable)a.push({nivel:"informativa",color:"azul",mensaje:"Este caso puede resolverse en primer nivel o no cumple referencia de rutina."});if(done<total)a.push({nivel:"bloqueo",color:"naranja",mensaje:`Faltan requisitos del checklist (${done}/${total}).`});if(!i.fuente?.length)a.push({nivel:"calidad",color:"gris",mensaje:"Falta fuente normativa visible; validar antes de uso institucional."});if(t.includes("gastroscop")&&!t.includes("signos de alarma"))a.push({nivel:"calidad",color:"azul",mensaje:"Verifique si el estudio endoscópico realmente cambia conducta."});if(t.includes("lumbalgia")&&!c.urgent)a.push({nivel:"informativa",color:"azul",mensaje:"No solicitar imagen de rutina si no hay banderas rojas."});if(t.includes("oftalm")&&!t.includes("agudeza visual"))a.push({nivel:"bloqueo",color:"naranja",mensaje:"Oftalmología requiere agudeza visual documentada."});return a}function edus(i,labels){const c=classify(i),cie=cie10(i).join(", "),als=alerts(i,labels.length,checklist(i).length);return`Sistema: RefiereCR
Sistema de apoyo a la referencia – Área de Salud Corredores

Paciente valorado(a) en primer nivel de atención.

Diagnóstico/condición: ${i.condicion}
CIE-10 sugerido: ${cie}
Especialidad/ruta sugerida: ${i.especialidad}
Nivel de referencia sugerido: ${c.decision}

Justificación clínica:
${i.criterios_referencia||"Según valoración clínica y criterios institucionales disponibles."}

Elementos verificados:
${labels.length?labels.map(x=>"- "+x).join("\n"):"- Checklist pendiente de completar"}

Exámenes requeridos/aportados:
${i.examenes_laboratorio||"No aplica / no especificado"}

Gabinete requerido/aportado:
${i.gabinete_requerido||"No aplica / no especificado"}

Manejo previo / pasos realizados:
${i.manejo_previo||i.pasos_previos||"No aplica / no especificado"}

Alertas RefiereCR:
${als.map(a=>"- "+a.mensaje).join("\n")||"- Sin alertas críticas"}

Fuente normativa:
${(i.fuente||[]).join("; ")||i.fuente_documento||"Fuente por validar"}

Nota: RefiereCR es herramienta de apoyo y no sustituye el criterio clínico.`}return{classify,severity,cie10,checklist,alerts,edus}})();