const PROFILE_LIMITS=Object.freeze({civil:80,phone:30,email:254,language:120,address:500,district:120,province:120,school:200,graduation:4});
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function isSafeProfilePhoto(value){
 return typeof value==='string'&&value.length<=2800000&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
}
function normalizeProfile(value){
 const result={};
 if(!value||typeof value!=='object'||Array.isArray(value))return result;
 for(const [key,max] of Object.entries(PROFILE_LIMITS)){
  if(Object.hasOwn(value,key)&&typeof value[key]==='string')result[key]=value[key].slice(0,max);
 }
 if(Object.hasOwn(value,'photo')&&isSafeProfilePhoto(value.photo))result.photo=value.photo;
 return result;
}
function readStoredProfile(storage){
 try{return normalizeProfile(JSON.parse(storage.getItem('aac-profile')||'{}'));}catch{return {};}
}
function csvCell(value){
 const text=String(value??'');
 return typeof value==='string'&&/^[\s\u0000-\u001f]*[=+@-]/.test(text)?"'"+text:text;
}
