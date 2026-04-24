/* App Criterios de Referencia CCSS · AS Corredores */
const criteria = Array.isArray(window.CRITERIA_DATA) ? window.CRITERIA_DATA : [];

const els = {
  totalCriteria: document.getElementById("totalCriteria"),
  totalSpecialties: document.getElementById("totalSpecialties"),
  search: document.getElementById("searchInput"),
  clear: document.getElementById("clearBtn"),
  specialty: document.getElementById("specialtyFilter"),
  priority: document.getElementById("priorityFilter"),
  results: document.getElementById("results"),
  count: document.getElementById("resultCount"),
  detail: document.getElementById("detailPanel")
};

let selectedId = null;

function safe(value){
  return (value ?? "").toString().trim();
}
function normalize(value){
  return safe(value).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"");
}
function priorityKind(item){
  const p = normalize([item.prioridad, item.signos_alarma_urgencias, item.no_corresponde_o_destino_alterno].join(" "));
  if (p.includes("urg") || p.includes("emerg") || p.includes("inmediata") || p.includes("alto riesgo")) return "red";
  if (p.includes("no referir") || p.includes("manejo local") || p.includes("primer nivel") || p.includes("no corresponde")) return "blue";
  if (p.includes("prioridad") || p.includes("grado 1") || p.includes("grado 2")) return "orange";
  if (p.includes("cupo") || p.includes("grado 3")) return "green";
  return "gray";
}
function priorityLabel(item){
  const k = priorityKind(item);
  if(k==="red") return "Urgente / Emergencias";
  if(k==="orange") return "Prioridad";
  if(k==="green") return "A cupo";
  if(k==="blue") return "Manejo I nivel / No referir";
  return safe(item.prioridad) || "Sin prioridad";
}
function pillClass(kind){
  return {red:"red",orange:"orange",green:"green",blue:"blue",gray:"gray"}[kind] || "gray";
}
function textSummary(text, max=160){
  text = safe(text);
  if(text.length <= max) return text;
  return text.slice(0, max).trim() + "…";
}
function searchableText(item){
  return normalize(Object.values(item).join(" "));
}
function getFiltered(){
  const q = normalize(els.search.value);
  const sp = normalize(els.specialty.value);
  const pr = normalize(els.priority.value);

  return criteria.filter(item => {
    const matchQ = !q || searchableText(item).includes(q);
    const matchSp = !sp || normalize(item.especialidad) === sp;
    const pk = normalize(priorityLabel(item) + " " + item.prioridad + " " + item.no_corresponde_o_destino_alterno);
    const matchPr = !pr || pk.includes(pr);
    return matchQ && matchSp && matchPr;
  });
}
function init(){
  els.totalCriteria.textContent = criteria.length;
  const specialties = [...new Set(criteria.map(i => safe(i.especialidad)).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"es"));
  els.totalSpecialties.textContent = specialties.length;
  specialties.forEach(sp => {
    const opt = document.createElement("option");
    opt.value = sp;
    opt.textContent = sp;
    els.specialty.appendChild(opt);
  });
  els.search.addEventListener("input", renderResults);
  els.specialty.addEventListener("change", renderResults);
  els.priority.addEventListener("change", renderResults);
  els.clear.addEventListener("click", () => {
    els.search.value = "";
    els.specialty.value = "";
    els.priority.value = "";
    renderResults();
  });
  renderResults();
}
function renderResults(){
  const list = getFiltered();
  els.count.textContent = `${list.length} encontrados`;
  els.results.innerHTML = "";

  if(!list.length){
    els.results.innerHTML = `<div class="empty-state"><h3>Sin resultados</h3><p>Pruebe con otro término, especialidad o prioridad.</p></div>`;
    return;
  }

  list.slice(0, 120).forEach(item => {
    const kind = priorityKind(item);
    const card = document.createElement("article");
    card.className = "card" + (item.id === selectedId ? " active" : "");
    card.innerHTML = `
      <div class="pill-row">
        <span class="pill ${pillClass(kind)}">${priorityLabel(item)}</span>
        <span class="pill blue">${escapeHtml(item.especialidad)}</span>
      </div>
      <h3>${escapeHtml(item.condicion)}</h3>
      <p>${escapeHtml(textSummary(item.criterios_referencia || item.observaciones || item.requisitos_expediente, 150))}</p>
    `;
    card.addEventListener("click", () => {
      selectedId = item.id;
      renderResults();
      renderDetail(item);
    });
    els.results.appendChild(card);
  });
}
function escapeHtml(str){
  return safe(str).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[c]));
}
function block(title, content){
  if(!safe(content)) return "";
  return `<section class="block"><h4>${title}</h4><p>${escapeHtml(content)}</p></section>`;
}
function checklistItems(item){
  const base = [];
  if(safe(item.criterios_referencia)) base.push(["criterios", "Criterios clínicos de referencia verificados"]);
  if(safe(item.signos_alarma_urgencias)) base.push(["alarma", "Signos de alarma / prioridad valorados"]);
  if(safe(item.examenes_laboratorio)) base.push(["labs", "Exámenes de laboratorio revisados o solicitados"]);
  if(safe(item.gabinete_requerido)) base.push(["gabinete", "Estudios de gabinete disponibles o justificados"]);
  if(safe(item.requisitos_expediente)) base.push(["expediente", "Anotaciones obligatorias del expediente completas"]);
  if(safe(item.manejo_previo) || safe(item.pasos_previos)) base.push(["manejo", "Manejo o pasos previos documentados"]);
  if(!base.length) base.push(["valoracion", "Valoración clínica documentada"]);
  return base;
}
function renderDetail(item){
  const kind = priorityKind(item);
  const checks = checklistItems(item);
  els.detail.innerHTML = `
    <div class="detail-header">
      <div class="pill-row">
        <span class="pill ${pillClass(kind)}">${priorityLabel(item)}</span>
        <span class="pill blue">${escapeHtml(item.especialidad)}</span>
      </div>
      <h2>${escapeHtml(item.condicion)}</h2>
      ${safe(item.grupo_etario) ? `<p><strong>Grupo etario / exclusiones:</strong> ${escapeHtml(item.grupo_etario)}</p>` : ""}
    </div>

    ${block("Criterios clínicos de referencia", item.criterios_referencia)}
    ${block("Signos de alarma / urgencias", item.signos_alarma_urgencias)}
    ${block("Exámenes de laboratorio requeridos", item.examenes_laboratorio)}
    ${block("Estudios de gabinete requeridos", item.gabinete_requerido)}
    ${block("Anotaciones obligatorias / requisitos del expediente", item.requisitos_expediente)}
    ${block("Manejo previo / tratamientos intentados", item.manejo_previo)}
    ${block("Pasos previos antes de referir", item.pasos_previos)}
    ${block("No corresponde / destino alterno", item.no_corresponde_o_destino_alterno)}
    ${block("Observaciones y fuente", [item.observaciones, item.fuente_documento ? "Fuente: " + item.fuente_documento : ""].filter(Boolean).join("\\n"))}

    <section class="block">
      <h4>Checklist de calidad de referencia</h4>
      <div class="checklist">
        ${checks.map(([id,label]) => `
          <label class="check-item">
            <input type="checkbox" data-check="${id}" />
            <span>${escapeHtml(label)}</span>
          </label>
        `).join("")}
      </div>
      <div id="statusBox" class="status-box warn">Complete el checklist para generar validación.</div>
      <div class="action-row">
        <button type="button" id="generateEdus">Generar texto EDUS</button>
        <button type="button" class="secondary" id="copyEdus">Copiar texto</button>
      </div>
    </section>

    <section class="block edus-box">
      <h4>Texto sugerido para EDUS</h4>
      <textarea id="edusText" placeholder="El texto se generará aquí al completar el checklist."></textarea>
    </section>
  `;

  els.detail.querySelectorAll("input[type=checkbox]").forEach(ch => ch.addEventListener("change", () => updateStatus(item)));
  els.detail.querySelector("#generateEdus").addEventListener("click", () => generateEdus(item));
  els.detail.querySelector("#copyEdus").addEventListener("click", copyEdus);
  updateStatus(item);
}
function getCheckState(){
  const boxes = [...els.detail.querySelectorAll("input[type=checkbox]")];
  const total = boxes.length;
  const done = boxes.filter(b => b.checked).length;
  return {total, done, complete: total > 0 && total === done};
}
function updateStatus(item){
  const box = els.detail.querySelector("#statusBox");
  if(!box) return;
  const {total, done, complete} = getCheckState();
  const kind = priorityKind(item);
  box.className = "status-box " + (kind === "red" ? "danger" : complete ? "ok" : "warn");
  if(kind === "red"){
    box.textContent = "Alerta: criterio con potencial urgencia. Priorice referencia inmediata si el hallazgo está presente.";
  } else if(complete){
    box.textContent = "Checklist completo: referencia clínicamente documentada.";
  } else {
    box.textContent = `Checklist incompleto: ${done}/${total} elementos verificados.`;
  }
}
function generateEdus(item){
  const {complete} = getCheckState();
  const kind = priorityKind(item);
  let text = "";

  if(kind === "red"){
    text = `Paciente valorado(a) en primer nivel con hallazgos compatibles con condición de alto riesgo.

Condición clínica: ${safe(item.condicion)}
Especialidad / destino sugerido: ${safe(item.especialidad)}
Criterios de alarma o urgencia identificados: ${safe(item.signos_alarma_urgencias) || "según valoración clínica documentada"}.

Se considera evento de atención urgente, por lo que se refiere de inmediato a Emergencias / nivel resolutivo correspondiente para valoración especializada y manejo oportuno.

Elementos aportados:
- Criterios de referencia: ${safe(item.criterios_referencia) || "No consignado"}
- Laboratorio: ${safe(item.examenes_laboratorio) || "No aplica / no disponible"}
- Gabinete: ${safe(item.gabinete_requerido) || "No aplica / no disponible"}
- Requisitos del expediente: ${safe(item.requisitos_expediente) || "No aplica / no disponible"}
- Manejo previo: ${safe(item.manejo_previo || item.pasos_previos) || "No aplica por prioridad clínica"}`;
  } else if(complete){
    text = `Se realiza valoración clínica integral en el primer nivel de atención.

Tras la revisión de los criterios de referencia institucionales disponibles en la herramienta local, la persona usuaria cumple criterios para valoración por ${safe(item.especialidad)}, debido a: ${safe(item.condicion)}.

Se documentan los siguientes elementos clínicos:
- Criterios de referencia cumplidos: ${safe(item.criterios_referencia) || "Según criterio clínico documentado"}
- Prioridad sugerida: ${priorityLabel(item)}
- Exámenes de laboratorio aportados/requeridos: ${safe(item.examenes_laboratorio) || "No aplica / no requerido"}
- Estudios de gabinete disponibles/requeridos: ${safe(item.gabinete_requerido) || "No aplica / no requerido"}
- Requisitos/anotaciones del expediente: ${safe(item.requisitos_expediente) || "No aplica / no especificado"}
- Manejo previo o pasos realizados: ${safe(item.manejo_previo || item.pasos_previos) || "No aplica / no especificado"}
- Observaciones: ${safe(item.observaciones) || "Sin observaciones adicionales"}

Por lo anterior, se emite referencia para valoración especializada, con el fin de garantizar continuidad, oportunidad y calidad de la atención.`;
  } else {
    text = `Tras la valoración clínica y revisión de criterios institucionales disponibles, la persona usuaria aún no cuenta con todos los elementos documentales mínimos para una referencia completa a ${safe(item.especialidad)} por ${safe(item.condicion)}.

Se recomienda completar los requisitos pendientes del checklist, optimizar manejo en primer nivel cuando corresponda y reevaluar según evolución clínica.

Elementos por verificar:
- Criterios de referencia: ${safe(item.criterios_referencia) || "No especificado"}
- Laboratorio: ${safe(item.examenes_laboratorio) || "No aplica / no especificado"}
- Gabinete: ${safe(item.gabinete_requerido) || "No aplica / no especificado"}
- Requisitos del expediente: ${safe(item.requisitos_expediente) || "No especificado"}`;
  }

  els.detail.querySelector("#edusText").value = text;
}
async function copyEdus(){
  const ta = els.detail.querySelector("#edusText");
  if(!ta.value.trim()){
    ta.value = "Primero genere el texto EDUS.";
    return;
  }
  try{
    await navigator.clipboard.writeText(ta.value);
  }catch(e){
    ta.select();
    document.execCommand("copy");
  }
}

init();
