let button = document.getElementById("themeBtn");

let body = document.getElementById("body");

let navbar = document.getElementById("navbar");
let buttons = document.querySelectorAll(".theme-btn");

button.addEventListener("click", function () {

    body.classList.toggle("bg-white-100");

    body.classList.toggle("bg-red-900");

    body.classList.toggle("text-white");


    navbar.classList.toggle("bg-slate-900");

navbar.classList.toggle("bg-white");

navbar.classList.toggle("text-white");

navbar.classList.toggle("text-black"); 


buttons.forEach(function(btn){

    btn.classList.toggle("bg-cyan-500");

    btn.classList.toggle("bg-green-600");

});

});