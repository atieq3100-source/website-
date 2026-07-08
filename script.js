const cards=document.querySelectorAll(".card");

document.addEventListener("mousemove",(e)=>{

let x=e.clientX/window.innerWidth-0.5;
let y=e.clientY/window.innerHeight-0.5;

cards.forEach((card,index)=>{

let speed=(index+1)*20;

card.style.transform=
`translate(${x*speed}px,${y*speed}px)`;

});

});
const boxes = document.querySelectorAll(
    ".feature-card,.course-card"
    );
    
    boxes.forEach(box => {
    
        box.addEventListener("mouseenter", () => {
            box.style.transition = "0.4s";
        });
    
    });
    const achievementBoxes = document.querySelectorAll(".box");

achievementBoxes.forEach(box => {

    box.addEventListener("mouseenter", () => {
        box.style.transform = "translateY(-15px) scale(1.05)";
    });

    box.addEventListener("mouseleave", () => {
        box.style.transform = "translateY(0) scale(1)";
    });

});
const reviewCards = document.querySelectorAll(".review-card");

reviewCards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX;
const y=e.offsetY;

card.style.background=
`radial-gradient(circle at ${x}px ${y}px,#00e5ff,#171717)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#171717";

});

});
const pricingCards = document.querySelectorAll(".price-card");

pricingCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transition=".4s";

});

});
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".question");

    const answer = item.querySelector(".answer");

    const icon = item.querySelector("span");

    question.addEventListener("click", () => {

        if(answer.style.maxHeight){

            answer.style.maxHeight = null;
            icon.innerHTML = "+";

        }else{

            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.innerHTML = "−";

        }

    });

});
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {

    btn.addEventListener("mousemove", (e) => {

        const rect = btn.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        btn.style.setProperty("--x", x + "px");
        btn.style.setProperty("--y", y + "px");

    });

}); 

document.addEventListener("visibilitychange",()=>{

    const slider=document.querySelector(".brand-track");
    
    if(document.hidden){
    
    slider.style.animationPlayState="paused";
    
    }else{
    
    slider.style.animationPlayState="running";
    
    }
    
    });
    const cta = document.querySelector(".cta");

document.addEventListener("mousemove",(e)=>{

const x = (e.clientX/window.innerWidth-0.5)*20;
const y = (e.clientY/window.innerHeight-0.5)*20;

cta.style.backgroundPosition=`${50+x}% ${50+y}%`;

});
const socialIcons = document.querySelectorAll(".social a");

socialIcons.forEach(icon=>{

icon.addEventListener("mouseenter",()=>{

icon.style.transition=".35s";

});

});