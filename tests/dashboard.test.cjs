const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../dashboard.js'),'utf8'),context);
function at(time){return JSON.parse(vm.runInContext(`JSON.stringify(dashboardState(new Date('${time}')))`,context));}
test('por la noche de Huánuco el inicio muestra las cuatro clases terminadas',()=>{
 const state=at('2026-12-22T04:00:00Z');
 assert.equal(state.greeting,'Buenas noches');
 assert.equal(state.date,'Lunes, 21 de diciembre de 2026');
 assert.equal(state.status,'No quedan más clases hoy');
 assert.equal(state.courses.length,4);
 assert.ok(state.courses.every(c=>c.status==='past'));
});
test('durante las clases señala la clase actual y las anteriores completadas',()=>{
 const state=at('2026-12-21T15:30:00Z');
 assert.equal(state.greeting,'Buenos días');
 assert.ok(state.status.startsWith('Ahora: INTRODUCCIÓN A LAS REDES'));
 assert.deepEqual(state.courses.map(c=>c.status),['past','past','current','upcoming']);
});
test('antes de comenzar presenta la siguiente clase',()=>{
 const state=at('2026-12-21T11:00:00Z');
 assert.ok(state.status.startsWith('Próxima: SISTEMAS OPERATIVOS'));
 assert.ok(state.courses.every(c=>c.status==='upcoming'));
});
test('no traslada las clases del lunes a días sin horario registrado',()=>{
 const state=at('2026-12-22T16:00:00Z');
 assert.equal(state.courses.length,0);
 assert.equal(state.status,'No tienes clases programadas hoy');
});
