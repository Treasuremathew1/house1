document.addEventListener("DOMContentLoaded", () => {
    function counter(id , start , end, duration){
     let obj= document.getElementById(id),
     current = start,
     range = end - start,
     increment = end > start ? 1 : -1 ,
     step = Math.abs(Math.floor(duration / range)),
     timer = setInterval(() => {
         current += increment;
         obj.textContent = current;
         if( current == end){
             clearInterval(timer);
         }
     }, step );
    }
    counter("count1", 0  , 8000 , 3000);
    counter("count2", 100, 30, 2500);
    counter("count3", 0  , 16000,3000);
    counter("count4", 0  , 99,3000);
 });
   
const menuBar = document.querySelector('.menu-bar');
const navbarContent = document.querySelector('.navbar-content');

menuBar.addEventListener('click', () => {
    navbarContent.classList.toggle('show-navbar');
});