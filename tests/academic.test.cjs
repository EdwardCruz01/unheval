const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../data.js'),'utf8');
const appSource=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
function setup(code=source,stored={}){
 const context=vm.createContext({localStorage:{getItem:key=>stored[key]??null,setItem:()=>{throw new Error('Las notas no se guardan en el navegador');}}});
 vm.runInContext(code,context);
 return {context,run:code=>vm.runInContext(code,context),json:code=>JSON.parse(vm.runInContext(`JSON.stringify(${code})`,context))};
}
test('las evaluaciones del código generan los cinco finales y el promedio del semestre',()=>{
 const app=setup();
 assert.deepEqual(app.json('HISTORY.map(c=>c[4])'),[14,11,12,14,18]);
 assert.deepEqual(app.json("NOTE_DETAILS['2206'].map(n=>n[2])"),[14,18,20,18]);
 assert.equal(app.run("PERIOD_SUMMARIES['2026 - II'].average.toFixed(2)"),'14.06');
 assert.equal(app.run('APPROVED_CREDITS'),77);
});
test('el cálculo aplica los pesos, admite cero y redondea a dos decimales',()=>{
 const app=setup();
 assert.equal(app.run("calculateCourseAverage([['A',1,0],['B',3,20]])"),15);
 assert.equal(app.run("calculateCourseAverage([['A',1,14],['B',2,20]])"),18);
 assert.equal(app.run("calculateCourseAverage([['A',2,0],['B',1,0]])"),0);
 assert.equal(app.run("calculateCourseAverage([['A',1,10],['B',2,11]])"),10.67);
});
test('cambiar las notas en el código actualiza todas las vistas derivadas',()=>{
 const changed=source.replace("'2206':[['PDU-I',1,14]","'2206':[['PDU-I',1,15]");
 assert.notEqual(changed,source);
 const app=setup(changed);
 assert.equal(app.run('HISTORY[4][4]'),18.14);
 assert.equal(app.run("PLAN.find(c=>c.code==='2206').grade"),18.14);
 assert.equal(app.run("ACADEMIC_RECORDS['2026 - II'][4][4]"),18.14);
 assert.equal(app.run("PERIOD_SUMMARIES['2026 - II'].average.toFixed(2)"),'14.09');
 assert.equal(app.run('ACCUMULATED_AVERAGE.toFixed(2)'),'14.05');
 assert.equal(app.run("ACADEMIC_RECORDS['2025 - II'][0][4]"),11);
});
test('los datos guardados por versiones anteriores no pueden cambiar las notas',()=>{
 for(const value of ['{broken',JSON.stringify({'2206':[0,0,0,0]}),JSON.stringify({'2206':[20,20,20,20]})]){
  const app=setup(source,{'aac-evaluations-v1':value});
  assert.equal(app.run('HISTORY[4][4]'),18);
  assert.equal(app.run('typeof saveCourseNotes'),'undefined');
  assert.equal(app.run("Reflect.set(NOTE_DETAILS['2206'][0],2,0)"),false);
 }
});
test('las inasistencias superiores al 50% se sustituyeron por 23%',()=>{
 const app=setup();
 assert.deepEqual(app.json('Object.values(ATTENDANCE).map(a=>a.percent)'),[23,2.94,23.53,23,23.53]);
});
test('la ventana de notas sólo muestra las cuatro evaluaciones y sus pesos',()=>{
 const app=setup();let received;
 app.context.modal=(eyebrow,title,body)=>{received={eyebrow,title,body};};
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../security.js'),'utf8'),app.context);
 const dialog=appSource.slice(appSource.indexOf('function showNotes('),appSource.indexOf('function showAttendance('));
 vm.runInContext("const safe=escapeHtml;let historyPeriod='2026 - II';function historyRows(){return HISTORY;}"+dialog+';showNotes(4)',app.context);
 assert.equal(received.title,'DISEÑO DE BASE DE DATOS');
 assert.equal((received.body.match(/class="note-row"/g)||[]).length,4);
 assert.ok(received.body.includes('14.00'));
 assert.ok(received.body.includes('Peso 3.00'));
 assert.doesNotMatch(received.body,/<input|<form|contenteditable|Guardar notas|Promedio final|÷|notes-formula/);
});
test('rechaza notas y pesos inválidos',()=>{
 const app=setup();
 for(const expression of ["[['A',1,-1]]","[['A',1,21]]","[['A',1,NaN]]","[['A',1,Infinity]]","[['A',0,14]]",'[]']){
  assert.throws(()=>app.run(`calculateCourseAverage(${expression})`));
 }
});
