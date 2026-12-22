const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../data.js'),'utf8');
function setup(initial={}){
 const store=new Map(Object.entries(initial));
 const context=vm.createContext({localStorage:{getItem:key=>store.get(key)??null,setItem:(key,value)=>store.set(key,value)}});
 vm.runInContext(source,context);
 return {store,run:code=>vm.runInContext(code,context),json:code=>JSON.parse(vm.runInContext(`JSON.stringify(${code})`,context))};
}
test('las parciales iniciales generan los cinco promedios finales esperados',()=>{
 const app=setup();
 assert.deepEqual(app.json('HISTORY.map(c=>c[4])'),[14,11,12,14,18]);
 assert.deepEqual(app.json("NOTE_DETAILS['2206'].map(n=>n[2])"),[14,18,20,18]);
 assert.equal(app.run("calculateCourseAverage(NOTE_DETAILS['2206'])"),18);
 assert.equal(app.run("PERIOD_SUMMARIES['2026 - II'].average.toFixed(2)"),'14.06');
});
test('el promedio utiliza pesos, admite cero y redondea a dos decimales',()=>{
 const app=setup();
 assert.equal(app.run("calculateCourseAverage([['A',1,0],['B',3,20]])"),15);
 assert.equal(app.run("calculateCourseAverage([['A',1,14],['B',2,20]])"),18);
 assert.equal(app.run("calculateCourseAverage([['A',2,0],['B',1,0]])"),0);
 assert.equal(app.run("calculateCourseAverage([['A',1,10],['B',2,11]])"),10.67);
});
test('guardar una nota recalcula historial, plan, periodo y acumulado',()=>{
 const app=setup();
 app.run("saveCourseNotes('2206',[15,18,20,18])");
 assert.equal(app.run('HISTORY[4][4]'),18.14);
 assert.equal(app.run("PLAN.find(c=>c.code==='2206').grade"),18.14);
 assert.equal(app.run("ACADEMIC_RECORDS['2026 - II'][4][4]"),18.14);
 assert.equal(app.run("PERIOD_SUMMARIES['2026 - II'].average.toFixed(2)"),'14.09');
 assert.equal(app.run('ACCUMULATED_AVERAGE.toFixed(2)'),'14.05');
 // Un código reutilizado en otro plan no debe modificar una nota histórica.
 assert.equal(app.run("ACADEMIC_RECORDS['2025 - II'][0][4]"),11);
});
test('desaprobar un curso actualiza los créditos y el porcentaje de avance',()=>{
 const app=setup();app.run("saveCourseNotes('2206',[0,0,0,0])");
 assert.equal(app.run('APPROVED_CREDITS'),73);
 assert.equal(app.run('REMAINING_CREDITS'),155);
 assert.equal(app.run('PROGRESS_PERCENT'),32);
 assert.equal(app.run("PERIOD_SUMMARIES['2026 - II'].average.toFixed(2)"),'9.82');
});
test('las notas se restauran al recargar sin alterar nombres ni pesos',()=>{
 const app=setup();app.run("saveCourseNotes('2206',[15,18,20,18])");
 const restored=setup(Object.fromEntries(app.store));
 assert.equal(restored.run('HISTORY[4][4]'),18.14);
 assert.deepEqual(restored.json("NOTE_DETAILS['2206'].map(n=>n[1])"),[1,1,2,3]);
});
test('rechaza notas y pesos inválidos sin modificar el estado',()=>{
 const app=setup();
 for(const values of ['[-1,18,20,18]','[21,18,20,18]','[NaN,18,20,18]','[Infinity,18,20,18]','[null,18,20,18]','[14,18]']){
  assert.throws(()=>app.run(`saveCourseNotes('2206',${values})`));
  assert.equal(app.run('HISTORY[4][4]'),18);
 }
 assert.throws(()=>app.run("calculateCourseAverage([['A',0,14]])"));
 assert.throws(()=>app.run('calculateCourseAverage([])'));
});
test('datos persistidos corruptos o fuera de rango recuperan los valores iniciales',()=>{
 for(const stored of ['{broken',JSON.stringify({'2206':[30,18,20,18]}),JSON.stringify({'2206':['14',18,20,18]}),JSON.stringify({'2206':[14]})]){
  const app=setup({'aac-evaluations-v1':stored});
  assert.equal(app.run('HISTORY[4][4]'),18);
  assert.deepEqual(app.json("NOTE_DETAILS['2206'].map(n=>n[2])"),[14,18,20,18]);
 }
});
