const menuBar = document.querySelector('.menu-bar');
const navbarContent = document.querySelector('.navbar-content');

menuBar.addEventListener('click', () => {
    navbarContent.classList.toggle('show-navbar');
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
