const menuBar = document.querySelector('.menu-bar');
const navbarContent = document.querySelector('.navbar-content');

menuBar.addEventListener('click', () => {
    navbarContent.classList.toggle('show-navbar');
});


let clientContent = document.getElementById('client-content');
let prevBtn = document.getElementById('prev-btn');
let nextBtn = document.getElementById('next-btn');

clientContent.addEventListener('wheel', (evt) => {
    evt.preventDefault();
});

nextBtn.addEventListener('click', () => {
    clientContent.style.scrollLeft = '50px';
    clientContent.scrollLeft += 900;
});

prevBtn.addEventListener('click', () => {
    clientContent.style.scrollLeft = '50px';
    clientContent.scrollLeft -= 900;
});



document.addEventListener('DOMContentLoaded', function ()  {
    let faqQuestion = document.querySelectorAll('.faq-question');
    faqQuestion.forEach(question => {
        question.addEventListener('click', function () {
            let answer = this.nextElementSibling;
            let icon = this.querySelector('.tagge-icon');

            if(answer.style.maxHeight){
                answer.style.maxHeight = null;
                answer.style.padding = "0 15px";
                /*icon.style.transform = "rotate(0deg)";
                icon.textContent = "+";*/
            }else{
                answer.style.maxHeight = answer.scrollHeight + 'px';
                answer.style.padding = "15px";
                /*icon.style.transform = "rotate(45deg)";
                icon.textContent = "−";*/
            }
        })
    })
});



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
   