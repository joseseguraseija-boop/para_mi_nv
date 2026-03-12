/* =========================
CONTRASEÑA
========================= */

function verificar(){

let pass="13/12/2025";

let input=document.getElementById("password").value;

if(input===pass){

document.getElementById("login").style.display="none";
document.getElementById("contenido").style.display="block";

}else{

document.getElementById("error").innerText="Contraseña incorrecta";

}

}



/* =========================
CONTADOR EXACTO
========================= */

let inicio=new Date("2025-12-13T00:00:00");

function actualizar(){

let ahora=new Date();

let diff=ahora-inicio;

let segundos=Math.floor(diff/1000);

let minutos=Math.floor(segundos/60);
let horas=Math.floor(minutos/60);
let dias=Math.floor(horas/24);
let meses=Math.floor(dias/30);

segundos%=60;
minutos%=60;
horas%=24;
dias%=30;

document.getElementById("contador").innerText=

meses+" meses "+
dias+" días "+
horas+" horas "+
minutos+" minutos "+
segundos+" segundos ❤️";

}

setInterval(actualizar,1000);



/* =========================
MENSAJE SORPRESA
========================= */

function mensaje(){

alert("Te amo muchísimo ❤️");

}



/* =========================
CORAZONES CAYENDO
========================= */

function crearCorazon(){

let corazon=document.createElement("div");

corazon.className="corazon";

corazon.innerHTML="💗";

corazon.style.left=Math.random()*100+"vw";

corazon.style.animationDuration=(Math.random()*3+2)+"s";

document.querySelector(".corazones").appendChild(corazon);

setTimeout(()=>{

corazon.remove();

},5000);

}

setInterval(crearCorazon,300);



/* =========================
CORAZONES AL TOCAR
========================= */

document.addEventListener("touchstart",(e)=>{

let corazon=document.createElement("div");

corazon.innerHTML="💖";

corazon.style.position="absolute";

corazon.style.left=e.touches[0].clientX+"px";

corazon.style.top=e.touches[0].clientY+"px";

corazon.style.fontSize="24px";

corazon.style.pointerEvents="none";

document.body.appendChild(corazon);

setTimeout(()=>{

corazon.remove();

},1000);

});



/* =========================
INSTAGRAM STORY
========================= */

function abrirStory(src){

document.getElementById("storyViewer").style.display="flex";

document.getElementById("storyImg").src=src;

}

function cerrarStory(){

document.getElementById("storyViewer").style.display="none";

}



/* =========================
MODO NOCHE
========================= */

document.getElementById("modoBtn").onclick=function(){

document.body.classList.toggle("dark");

};



/* =========================
NOMBRE FLOTANTE CON CORAZONES
========================= */

/* CAMBIA ESTE NOMBRE */

let nombreElla="CAMILA";

function crearNombre(){

let item=document.createElement("div");

item.className="nombre-item";

let corazones=["💖","💗","💕","💞"];

let corazon=corazones[Math.floor(Math.random()*corazones.length)];

item.innerText=corazon+" "+nombreElla+" "+corazon;

item.style.left=Math.random()*100+"vw";

document.querySelector(".nombre-flotante").appendChild(item);

setTimeout(()=>{

item.remove();

},6000);

}

setInterval(crearNombre,2000);