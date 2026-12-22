const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../security.js'),'utf8'),context);
const run=code=>vm.runInContext(code,context);
const json=code=>JSON.parse(run(`JSON.stringify(${code})`));
test('los caracteres de texto no se interpretan como etiquetas ni atributos',()=>{
 assert.equal(run('escapeHtml(\'<img src=x onerror="alert(1)">\')'),'&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
 assert.equal(run('escapeHtml(null)'),'');
});
test('el perfil admite únicamente campos de texto conocidos y fotos raster embebidas',()=>{
 assert.deepEqual(json('normalizeProfile(null)'),{});
 assert.deepEqual(json('normalizeProfile([])'),{});
 assert.deepEqual(json('normalizeProfile({phone:123,email:"a@example.com",unknown:"x",photo:"https://example.com/photo.png"})'),{email:'a@example.com'});
 assert.equal(run("normalizeProfile({address:'A'.repeat(900)}).address.length"),500);
 assert.deepEqual(json('normalizeProfile(JSON.parse(\'{"__proto__":{"admin":true},"phone":"123"}\'))'),{phone:'123'});
});
test('se rechazan fotos SVG, URLs externas y datos fuera de límite',()=>{
 for(const value of ['https://example.com/x.png','javascript:alert(1)','data:image/svg+xml;base64,PHN2Zz4=','//example.com/x']){
  assert.equal(run(`isSafeProfilePhoto(${JSON.stringify(value)})`),false);
 }
 assert.equal(run("isSafeProfilePhoto('data:image/png;base64,AQID')"),true);
 assert.equal(run("isSafeProfilePhoto('data:image/png;base64,'+'A'.repeat(2800000))"),false);
});
test('el CSV neutraliza fórmulas y conserva cifras y texto normal',()=>{
 for(const value of ['=1+1','+SUM(A1)','-1+1','@SUM(A1)','  =1+1',String.fromCharCode(9)+'=1+1']){
  assert.equal(run(`csvCell(${JSON.stringify(value)})`),"'"+value);
 }
 assert.equal(run("csvCell(14)"),'14');
 assert.equal(run("csvCell('PROGRAMACIÓN I')"),'PROGRAMACIÓN I');
});
test('la página restringe scripts y conexiones y no contiene avisos de edición de notas',()=>{
 const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 assert.ok(html.includes("script-src 'self'"));
 assert.ok(html.includes("object-src 'none'"));
 assert.ok(html.includes("connect-src 'none'"));
 assert.ok(html.includes('content="no-referrer"'));
 assert.ok(html.indexOf('src="security.js"')<html.indexOf('src="app.js"'));
 assert.doesNotMatch(app,/Guardar notas|notes-formula|Promedio final calculado|Fechas anteriores registradas en las capturas|prototipo/i);
});
