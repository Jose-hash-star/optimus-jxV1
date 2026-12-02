const plans = [
 {name:"Lunes",focus:"Pecho, hombros y brazos",items:[["Flexiones","3 × 8–12"],["Flexiones inclinadas","3 × 10"],["Fondos en silla (controlados)","2 × 8"],["Curl de bíceps con mochila","3 × 12"],["Plancha","3 × 25 s"]]},
 {name:"Martes",focus:"Cardio y movilidad",items:[["Marcha rápida o trote suave","15 min"],["Jumping jacks","3 × 30 s"],["Movilidad de hombros y cadera","8 min"],["Estiramientos suaves","5 min"]]},
 {name:"Miércoles",focus:"Core, abdomen y piernas",items:[["Sentadillas","3 × 15"],["Zancadas","3 × 10 por pierna"],["Dead bug","3 × 10 por lado"],["Plancha","3 × 30 s"],["Crunch bicicleta","3 × 12 por lado"]]},
 {name:"Jueves",focus:"Recuperación y movilidad",items:[["Paseo ligero","20 min"],["Movilidad general","10 min"]]},
 {name:"Viernes",focus:"Brazos y cuerpo completo",items:[["Flexiones","3 × 8–12"],["Sentadillas","3 × 15"],["Curl con mochila","3 × 12"],["Flexiones cerradas (adaptadas)","2 × 6–10"],["Plancha lateral","2 × 20 s por lado"]]},
 {name:"Sábado",focus:"Actividad deportiva",items:[["Deporte, caminar o bici","25–40 min"],["Estiramientos","5 min"]]},
 {name:"Domingo",focus:"Descanso",items:[["Descanso y recuperación","A tu ritmo"]]}
];
const tutorials=["Flexiones","Sentadillas","Plancha","Dead bug","Zancadas","Crunch bicicleta","Curl de bíceps con mochila","Jumping jacks","Plancha lateral","Movilidad general"];
const $=id=>document.getElementById(id);
let state=JSON.parse(localStorage.getItem("optimusJX")||'{"xp":0,"done":0,"streak":0,"last":""}');
function save(){localStorage.setItem("optimusJX",JSON.stringify(state));renderStats()}
function todayIndex(){return (new Date().getDay()+6)%7}
function render(){
 const p=plans[todayIndex()];$("today").textContent=new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"short"}).toUpperCase();
 $("dayTitle").textContent=p.name+" · "+p.focus;$("dayFocus").textContent="Completa los ejercicios con buena técnica. Descansa 60–90 segundos entre series y adapta las repeticiones a tu nivel.";
 $("dayTag").textContent="JX-0"+(todayIndex()+1);
 $("exerciseList").innerHTML=p.items.map(([n,d])=>`<div class="exercise"><div><b>${n}</b><small>${d}</small></div><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(n+" técnica correcta") }">▶ TUTORIAL</a></div>`).join("");
 $("library").innerHTML=tutorials.map(n=>`<a class="lib-item" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(n+" técnica correcta") }">${n}<span>VER EN YOUTUBE ↗</span></a>`).join("");
 $("completeBtn").disabled=state.last===new Date().toDateString();
 $("completeBtn").textContent=$("completeBtn").disabled?"MISIÓN COMPLETADA HOY":"✓ COMPLETAR MISIÓN (+50 XP)";
 renderStats();
}
function renderStats(){
 $("xp").textContent=state.xp+" XP";$("done").textContent=state.done;$("streak").textContent=state.streak;
 const lvl=Math.floor(state.xp/100)+1;$("level").textContent=lvl;$("rank").textContent=lvl<3?"RECLUTA":lvl<6?"OPERADOR":lvl<10?"ÉLITE":"LEYENDA";
 $("progressText").textContent=(state.xp%100)+" / 100 XP";$("progressBar").style.width=(state.xp%100)+"%";
}
$("completeBtn").addEventListener("click",()=>{const now=new Date().toDateString();if(state.last===now)return;const yesterday=new Date(Date.now()-86400000).toDateString();state.streak=state.last===yesterday?state.streak+1:1;state.last=now;state.xp+=50;state.done++;save();render();$("completeMsg").textContent="Misión registrada. Buen trabajo, sigue construyendo constancia."});
$("notifyBtn").addEventListener("click",async()=>{if(!("Notification" in window)){$("completeMsg").textContent="Este navegador no permite notificaciones.";return}const permission=await Notification.requestPermission();$("completeMsg").textContent=permission==="granted"?"Notificaciones permitidas. El recordatorio funciona mientras OPTIMUS JX esté abierta.":"No se han permitido las notificaciones."});
$("reminder").addEventListener("change",()=>localStorage.setItem("optimusReminder",$("reminder").value));
$("resetBtn").addEventListener("click",()=>{if(confirm("¿Seguro que quieres borrar todo tu progreso?")){state={xp:0,done:0,streak:0,last:""};save();render()}});
const savedTime=localStorage.getItem("optimusReminder");if(savedTime)$("reminder").value=savedTime;
let notified="";
setInterval(()=>{if(!("Notification" in window)||Notification.permission!=="granted")return;const t=$("reminder").value,now=new Date(),key=now.toDateString()+t;if(now.getHours()+":"+String(now.getMinutes()).padStart(2,"0")===t&&notified!==key){new Notification("OPTIMUS JX · Misión disponible",{body:"Es hora de entrenar. Entra y completa tu misión de hoy."});notified=key}},15000);
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();