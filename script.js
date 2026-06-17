// script.js

function reveal(){

const reveals = document.querySelectorAll('.reveal');

reveals.forEach((element)=>{

const windowHeight = window.innerHeight;

const elementTop = element.getBoundingClientRect().top;

if(elementTop < windowHeight - 100){

element.classList.add('active');

}

});

}

window.addEventListener('scroll', reveal);

reveal();

/* MODE SOMBRE */

const darkButton = document.getElementById('dark-mode-toggle');

darkButton.addEventListener('click', ()=>{

document.body.classList.toggle('dark-mode');

});