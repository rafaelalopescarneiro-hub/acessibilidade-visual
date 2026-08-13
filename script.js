let tamanho = 18;

function aumentarFonte(){

tamanho +=2;

document.body.style.fontSize=tamanho+"px";

}

function diminuirFonte(){

if(tamanho>12){

tamanho-=2;

document.body.style.fontSize=tamanho+"px";

}

}

function altoContraste(){

document.body.classList.toggle("alto");

}

function lerPagina(){

let texto=document.body.innerText;

let voz=new SpeechSynthesisUtterance(texto);

voz.lang="pt-BR";

speechSynthesis.cancel();

speechSynthesis.speak(voz);

}

const topo=document.getElementById("topo");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topo.style.display="block";

}else{

topo.style.display="none";

}

}

topo.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}