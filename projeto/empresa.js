let slideAtual = 0;

let slides = document.querySelectorAll(".slide");

function mostrarSlide(){

slides.forEach(slide => slide.classList.remove("ativo"));

slides[slideAtual].classList.add("ativo");

}

function proximo(){

slideAtual++;

if(slideAtual >= slides.length){

slideAtual = 0;

}

mostrarSlide();

}

function anterior(){

slideAtual--;

if(slideAtual < 0){

slideAtual = slides.length - 1;

}

mostrarSlide();

}

function irSlide(n){

slideAtual = n;

mostrarSlide();

}

setInterval(proximo,5000);