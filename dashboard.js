const MONDAY_SCHEDULE=Object.freeze([
 Object.freeze({start:'07:45',end:'09:15',course:'SISTEMAS OPERATIVOS',room:'SL01LA25-LABORATORIO DE INFORMÁTICA Y COMPUTACIÓN'}),
 Object.freeze({start:'09:15',end:'10:00',course:'SISTEMAS OPERATIVOS',room:'SL01LA25-LABORATORIO DE INFORMÁTICA Y COMPUTACIÓN'}),
 Object.freeze({start:'10:00',end:'11:30',course:'INTRODUCCIÓN A LAS REDES',room:'AULA 101'}),
 Object.freeze({start:'11:30',end:'13:00',course:'CAMPOS ELECTROMAGNÉTICOS',room:'AULA 101'})
]);
function dashboardState(now=new Date()){
 const timeZone='America/Lima';
 const parts=Object.fromEntries(new Intl.DateTimeFormat('es-PE',{timeZone,weekday:'long',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
 const hour=Number(parts.hour), minute=hour*60+Number(parts.minute);
 const toMinutes=time=>{const [h,m]=time.split(':').map(Number);return h*60+m;};
 const courses=parts.weekday==='lunes'?MONDAY_SCHEDULE.map(c=>({...c,status:minute>=toMinutes(c.end)?'past':minute>=toMinutes(c.start)?'current':'upcoming'})):[];
 const current=courses.find(c=>c.status==='current');
 const next=courses.find(c=>c.status==='upcoming');
 let status='No tienes clases programadas hoy';
 if(current)status=`Ahora: ${current.course} · ${current.start}–${current.end}`;
 else if(next)status=`Próxima: ${next.course} · ${next.start}–${next.end}`;
 else if(courses.length)status='No quedan más clases hoy';
 const date=new Intl.DateTimeFormat('es-PE',{timeZone,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
 return {greeting:hour<12?'Buenos días':hour<18?'Buenas tardes':'Buenas noches',date:date.charAt(0).toUpperCase()+date.slice(1),courses,status};
}
