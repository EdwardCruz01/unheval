const SCHOOL='INGENIERÍA DE SISTEMAS (HUANUCO) / PREGRADO';
const STUDENT={code:'2025150006',password:'Armando01.',name:'CRUZ VALDIVIA EDWARD LENIN',dni:'61017024'};
const HISTORY=[
['1201','ESTADÍSTICA DESCRIPTIVA',3,'02',null,'08/12/2026','RIVERA VIDAL DE SANCHEZ HEIDY VELSY'],
['2202','CAMPOS ELECTROMAGNÉTICOS',3,'Grupo único',null,'11/12/2026','NUÑEZ PEREZ OSCAR ALFONSO'],
['2204','INTRODUCCIÓN A LAS REDES',3,'01',null,'09/12/2026','PASQUEL CAJAS ALEXANDER FRANK'],
['2205','SISTEMAS OPERATIVOS',4,'01',null,'02/12/2026','JESUS TOLENTINO INES EUSEBIA'],
['2206','DISEÑO DE BASE DE DATOS',4,'01',null,'02/12/2026','CHUQUIYAURI SALDIVAR ELMER SANTIAGO']];
// Datos transcritos de las capturas y de la lista proporcionada.
const PLAN_TEXT=`1|1101|CIENCIAS MATEMÁTICAS|6|—|13|08/12/2025||CONVALIDACION|2026 I
1|1102|COMUNICACIÓN|6|—
1|1103|CÁLCULO DIFERENCIAL|4|—|15|25/07/2025||CONVALIDACION|2026 I
1|1104|INTRODUCCIÓN A LA INGENIERÍA DE SISTEMAS|3|—|16|27/07/2026|LEON TRUJILLO MARX DANLY|REGULAR|2026 I
1|1105|ALGORITMO Y FUNDAMENTOS DE PROGRAMACIÓN|4|—|14|21/07/2025||CONVALIDACION|2026 I
1|1201|ESTADÍSTICA DESCRIPTIVA|3|1101
1|1202|CIENCIAS NATURALES Y DEL AMBIENTE|6|—|15|26/03/2025||CONVALIDACION|2026 I
1|1203|IDIOMA INGLÉS|6|—
1|1204|CÁLCULO INTEGRAL|4|1103|14|27/02/2026||CONVALIDACION|2026 I
1|1205|PROGRAMACIÓN I|4|1105|15|11/12/2025||CONVALIDACION|2026 I
2|2101|SISTEMAS DINÁMICOS CON ECUACIONES DIFERENCIALES|4|1204|13|24/07/2026|CHUQUIYAURI SALDIVAR ELMER SANTIAGO|REGULAR|2026 I
2|2102|MECÁNICA DE LAS PARTÍCULAS|3|1204|11|12/12/2025||CONVALIDACION|2026 I
2|2103|CIENCIAS SOCIALES Y DEL COMPORTAMIENTO HUMANO|6|—
2|2104|TEORÍA GENERAL DE SISTEMAS|3|1104
2|2105|HERRAMIENTAS GRÁFICAS PARA TI|3|—|11|10/12/2025||CONVALIDACION|2026 I
2|2106|PROGRAMACIÓN II|4|1205|15|23/07/2026|CHUQUIYAURI SALDIVAR ELMER SANTIAGO|REGULAR|2026 I
2|2201|ESTADÍSTICA INFERENCIAL|3|1201
2|2202|CAMPOS ELECTROMAGNÉTICOS|3|2102
2|2203|FILOSOFÍA|6|—|15|23/07/2025||CONVALIDACION|2026 I
2|2204|INTRODUCCIÓN A LAS REDES|3|2102 Y 2105|12|09/12/2026|PASQUEL CAJAS ALEXANDER FRANK|REGULAR|2026 II
2|2205|SISTEMAS OPERATIVOS|4|—
2|2206|DISEÑO DE BASE DE DATOS|4|2106|18|02/12/2026|CHUQUIYAURI SALDIVAR ELMER SANTIAGO|REGULAR|2026 II
3|3101|MÉTODOS NUMÉRICOS|4|2101
3|3102|DISEÑO DE REDES DE COMUNICACIONES|4|2204
3|3103|ARQUITECTURA DE TI|3|2205
3|3104|ADMINISTRACIÓN DE SERVIDORES|4|2205
3|3105|DESARROLLO DE SOLUCIONES WEB|4|2206
3|3106|ANÁLISIS Y DISEÑO DE SISTEMAS|4|2206
3|3201|DISEÑO DE PROCESOS|4|2104
3|3202|SIMULACIÓN DE SISTEMAS|4|2104
3|3203|INTERNET DE LAS COSAS|4|3105
3|3204|SISTEMAS INTELIGENTES|4|3105
3|3205|METODOLOGÍAS DE DESARROLLO DE SOFTWARE|3|3106
3|3206|ADMINISTRACIÓN DE BASE DE DATOS|4|2206
4|4101|COSTOS Y PRESUPUESTO|3|2201
4|4102|PROSPECTIVA|3|—
4|4103|INGENIERÍA DE PROCESOS|4|3201
4|4104|GESTIÓN DE SERVICIOS DE TI|4|3202
4|4105|MICROPROCESADORES Y ROBÓTICA|4|3205
4|4106|CIENCIA DE DATOS|4|3206
4|4201|METODOLOGÍA DE LA INVESTIGACIÓN CIENTÍFICA|3|2201
4|4202|PLANEAMIENTO ESTRATÉGICO|3|4102 Y 4103
4|4203|ADMINISTRACIÓN DE REDES DE COMUNICACIONES|3|3102
4|4204|SEGURIDAD INFORMÁTICA|4|4105
4|4205|INGENIERÍA DE SOFTWARE|4|4105
4|4206|INTELIGENCIA ARTIFICIAL|3|4106
4|4207|VIRTUALIZACIÓN DE SERVIDORES|3|—|||||E
4|4208|CLOUD COMPUTING|3|—|||||E
4|4209|TÓPICOS AVANZADOS|3|—|||||E
4|4210|TEORÍA DE LENGUAJE DE COMPILADORES|3|—|14|22/07/2025||CONVALIDACION|2026 I|E
5|5101|INVESTIGACIÓN DE OPERACIONES|4|4201
5|5102|FORMULACIÓN Y EVALUACIÓN DE PROYECTOS|4|4101
5|5103|GOBIERNO Y GESTIÓN DE TECNOLOGÍAS DE INFORMACIÓN|4|4104
5|5104|DERECHO INFORMÁTICO|3|4204
5|5105|CIBERSEGURIDAD Y HACKING ÉTICO|4|4203
5|5106|EMPRENDIMIENTO E INNOVACIÓN CON TI|3|—|||||E
5|5107|MARKETING DIGITAL|3|—|12|24/07/2026|LEON TRUJILLO MARX DANLY|REGULAR|2026 I|E
5|5108|BIG DATA|3|—|||||E
5|5109|REDES INALÁMBRICAS|3|—|16|27/07/2026|PASQUEL CAJAS ALEXANDER FRANK|REGULAR|2026 I|E
5|5201|PROYECTO INTER Y TRANSDISCIPLINARIO|4|5101
5|5202|TRABAJO DE INVESTIGACIÓN|4|5101
5|5203|GESTIÓN DE PROYECTOS|4|5102
5|5204|INGENIERÍA EMPRESARIAL|4|4202
5|5205|INTELIGENCIA DE NEGOCIOS|3|5103
5|5206|AUDITORÍA DE SISTEMAS|4|5104`;
const PLAN=PLAN_TEXT.split('\n').map(line=>{const a=line.split('|');return {year:+a[0],code:a[1],name:a[2],credits:+a[3],prereq:a[4],grade:a[5]?+a[5]:null,date:a[6]||'—',teacher:a[7]||'',mode:a[8]||'',period:a[9]==='E'?'':a[9]||'',type:a[10]==='E'||a[9]==='E'?'ELECTIVO':'OBLIGATORIO'};});
const PAYMENTS=[['16/03/2026','182050070002201','MATRICULA ALUMNOS REGULARES',50],['03/01/2026','182050070000101','CURSO DE VERANO',200],['27/03/2025','0027421','CONVALIDACIONES DE PREGRADO',33]];
// Parciales ajustadas para la simulación: producen los finales del PDF.
// Se conservan los pesos de las capturas. PDU-I se actualiza a 14.
const DEFAULT_NOTE_DETAILS={
 '1201':[['PEUI',1,15],['PEUII',1,13],['PEUIII',1,16],['PEUIV',1,12]],
 '2202':[['PCU - I',1,8],['PCU - II',2,11],['PCU - III',3,8],['PCU - IV',4,14]],
 '2204':[['Unidad I',1,11],['Unidad II',1,6],['Unidad III',1,16],['Trabajo Final',3,13]],
 '2205':[['Unidad I',1,14],['Unidad II',1,12],['Unidad III',1,14],['Unidad IV',2,15]],
 '2206':[['PDU-I',1,14],['PDU-II',1,18],['PDU-III',2,20],['PDU-IV',3,18]]
};
const NOTE_DETAILS=JSON.parse(JSON.stringify(DEFAULT_NOTE_DETAILS));
const NOTES_STORAGE_KEY='aac-evaluations-v1';
function calculateCourseAverage(details){
 if(!Array.isArray(details)||!details.length)throw new Error('Faltan evaluaciones.');
 let sum=0,weights=0;
 for(const [,weight,note] of details){
  if(!Number.isFinite(weight)||weight<=0||!Number.isFinite(note)||note<0||note>20)throw new Error('Las notas deben estar entre 0 y 20.');
  sum+=weight*note;weights+=weight;
 }
 return Number((sum/weights).toFixed(2));
}
// Sólo se recuperan notas válidas; los nombres y pesos proceden de la configuración.
try{
 const stored=JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY)||'{}');
 for(const [code,defaults] of Object.entries(DEFAULT_NOTE_DETAILS)){
  const values=stored?.[code];
  if(Array.isArray(values)&&values.length===defaults.length&&values.every(n=>Number.isFinite(n)&&n>=0&&n<=20)){
   NOTE_DETAILS[code]=defaults.map(([label,weight],i)=>[label,weight,values[i]]);
  }
 }
}catch{/* El almacenamiento puede no estar disponible o contener datos inválidos. */}
function syncCourseGrades(){
 HISTORY.forEach(c=>{
  c[4]=calculateCourseAverage(NOTE_DETAILS[c[0]]);
  c[7]=NOTE_DETAILS[c[0]].map(n=>n[2]);
  const row=PLAN.find(p=>p.code===c[0]);
  Object.assign(row,{grade:c[4],date:c[5],teacher:c[6],mode:'REGULAR',period:'2026 II'});
 });
}
syncCourseGrades();
const ACADEMIC_RECORDS={
 '2026 - II':HISTORY,
 '2026 - I':PLAN.filter(c=>c.grade!==null&&c.period==='2026 I').map(c=>[c.code,c.name,c.credits,c.code==='1104'?'02':c.code==='5107'?'01':'—',c.grade,c.date,c.teacher||'—',null,c.mode]),
 '2025 - II':[
 ['1201','FÍSICA I',4,'—',11,'12/12/2025','LEON TRUJILLO MARX DANLY',null,'REGULAR'],
 ['1202','CÁLCULO INTEGRAL',4,'—',9,'02/12/2025','PERALES FLORES ROBERTO SIXTO',null,'REGULAR'],
 ['1202','CÁLCULO INTEGRAL',4,'—',14,'27/02/2026','FLORES VIDAL JIMMY GROVER',null,'CURSO DE VERANO'],
 ['1204','PROGRAMACIÓN I',4,'02',15,'11/12/2025','PIÑAN GARCIA JHONNY HENRY',null,'REGULAR'],
 ['1205','MATEMÁTICA DISCRETA',4,'—',14,'08/12/2025','RIVERA VIDAL DE SANCHEZ HEIDY VELSY',null,'REGULAR'],
 ['1207','HERRAMIENTAS GRÁFICAS PARA INGENIERÍA',3,'—',11,'10/12/2025','REYNA GONZALEZ JULISSA ELIZABETH',null,'REGULAR']],
 '2025 - I':[
 ['1101','CÁLCULO DIFERENCIAL',4,'02',15,'25/07/2025','LEON TRUJILLO MARX DANLY',null,'REGULAR'],
 ['1102','MATEMÁTICA BÁSICA',4,'—',12,'26/03/2025','—',null,'CONVALIDACION'],
 ['1103','LENGUA Y COMPRENSIÓN DE LECTURA',2,'—',16,'26/03/2025','—',null,'CONVALIDACION'],
 ['1104','FUNDAMENTOS DE PROGRAMACIÓN Y COMPUTACIÓN',4,'02',14,'21/07/2025','RIVERA VIDAL DE SANCHEZ HEIDY VELSY',null,'REGULAR'],
 ['1105','QUÍMICA GENERAL',4,'—',15,'26/03/2025','—',null,'CONVALIDACION'],
 ['1106','REINGENIERÍA MENTAL',3,'01',15,'23/07/2025','PEREZ SOLIS MILTON CESAR',null,'REGULAR'],
 ['2104','SISTEMAS ECONÓMICOS',3,'—',16,'15/07/2025','VILLAVICENCIO GUARDIA PEDRO GETULIO',null,'REGULAR'],
 ['2108','TEORÍA DE LENGUAJES Y COMPILADORES',3,'—',14,'22/07/2025','LEON TRUJILLO MARX DANLY',null,'REGULAR']]
};
const PERIOD_SUMMARIES={
 '2026 - II':{credits:17,average:HISTORY.reduce((s,c)=>s+c[2]*c[4],0)/17},
 '2026 - I':{credits:60,average:14.35},
 '2025 - II':{credits:23,average:12.39},
 '2025 - I':{credits:27,average:14.76}
};
let APPROVED_CREDITS,REMAINING_CREDITS,PROGRESS_PERCENT,ACCUMULATED_AVERAGE;
function refreshAcademicTotals(){
 syncCourseGrades();
 PERIOD_SUMMARIES['2026 - II'].average=HISTORY.reduce((s,c)=>s+c[2]*c[4],0)/PERIOD_SUMMARIES['2026 - II'].credits;
 APPROVED_CREDITS=PLAN.filter(c=>c.grade!==null&&c.grade>=11).reduce((s,c)=>s+c.credits,0);
 REMAINING_CREDITS=228-APPROVED_CREDITS;
 PROGRESS_PERCENT=Math.round(APPROVED_CREDITS/228*100);
 const accumulated=PLAN.filter(c=>c.grade!==null);
 ACCUMULATED_AVERAGE=accumulated.reduce((s,c)=>s+c.credits*c.grade,0)/accumulated.reduce((s,c)=>s+c.credits,0);
}
function saveCourseNotes(code,values){
 const defaults=DEFAULT_NOTE_DETAILS[code];
 if(!defaults||!Array.isArray(values)||values.length!==defaults.length)throw new Error('Evaluaciones inválidas.');
 const details=defaults.map(([label,weight],i)=>[label,weight,values[i]]);
 calculateCourseAverage(details);
 NOTE_DETAILS[code]=details;
 refreshAcademicTotals();
 try{
  localStorage.setItem(NOTES_STORAGE_KEY,JSON.stringify(Object.fromEntries(Object.entries(NOTE_DETAILS).map(([key,notes])=>[key,notes.map(n=>n[2])]))));
  return true;
 }catch{return false;}
}
refreshAcademicTotals();
// Sólo fechas visibles: no se generan asistencias para intervalos no capturados.
const ATTENDANCE={
 '1201':{percent:52.94,rows:[['11/12/2026','Tarde'],['08/12/2026','Presente'],['04/12/2026','Ausente'],['01/12/2026','Presente'],['27/11/2026','Ausente'],['24/11/2026','Ausente'],['20/11/2026','Tarde'],['17/11/2026','Ausente'],['11/09/2026','Presente'],['08/09/2026','Presente'],['04/09/2026','Ausente'],['01/09/2026','Presente'],['28/08/2026','Ausente'],['25/08/2026','Ausente'],['21/08/2026','Ausente'],['18/08/2026','Ausente']]},
 '2202':{percent:2.94,rows:[['11/12/2026','Presente'],['07/12/2026','Presente'],['04/12/2026','Presente'],['30/11/2026','Presente'],['27/11/2026','Ausente'],['23/11/2026','Presente'],['20/11/2026','Presente'],['16/11/2026','Presente'],['11/09/2026','Presente'],['07/09/2026','Presente'],['04/09/2026','Presente'],['31/08/2026','Presente'],['28/08/2026','Presente'],['24/08/2026','Presente'],['21/08/2026','Presente'],['17/08/2026','Presente']]},
 '2204':{percent:23.53,rows:[['09/12/2026','Presente'],['07/12/2026','Presente'],['02/12/2026','Presente'],['30/11/2026','Presente'],['25/11/2026','Presente'],['23/11/2026','Presente'],['18/11/2026','Presente'],['16/11/2026','Presente'],['09/09/2026','Presente'],['07/09/2026','Ausente'],['02/09/2026','Presente'],['31/08/2026','Ausente'],['26/08/2026','Ausente'],['24/08/2026','Ausente'],['19/08/2026','Ausente'],['17/08/2026','Presente']]},
 '2205':{percent:61.76,rows:[['07/12/2026','Presente'],['02/12/2026','Ausente'],['30/11/2026','Tarde'],['25/11/2026','Tarde'],['23/11/2026','Ausente'],['18/11/2026','Ausente'],['16/11/2026','Ausente'],['11/11/2026','Ausente'],['14/09/2026','Ausente'],['09/09/2026','Ausente'],['07/09/2026','Ausente'],['02/09/2026','Ausente'],['31/08/2026','Ausente'],['26/08/2026','Ausente'],['24/08/2026','Ausente'],['19/08/2026','Ausente']]},
 '2206':{percent:23.53,rows:[['09/12/2026','Presente'],['08/12/2026','Presente'],['02/12/2026','Presente'],['01/12/2026','Ausente'],['25/11/2026','Ausente'],['24/11/2026','Presente'],['18/11/2026','Presente'],['17/11/2026','Presente'],['06/10/2026','Presente'],['06/10/2026','Presente'],['02/09/2026','Presente'],['02/09/2026','Presente'],['01/09/2026','Ausente'],['25/08/2026','Ausente'],['19/08/2026','Ausente'],['18/08/2026','Presente']]}
};
