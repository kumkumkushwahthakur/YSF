// =========================
// SPARKPATH SCRIPT PART 1
// =========================

// Active Navigation

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link=>{

const href=link.getAttribute("href");

if(href===currentPage || (currentPage==="" && href==="index.html")){

link.classList.add("active");

}

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth",

block:"start"

});

}

});

});

// Header Shadow

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>60){

header.style.background="rgba(255,255,255,.96)";

header.style.boxShadow="0 12px 35px rgba(0,0,0,.08)";

}else{

header.style.background="rgba(255,255,255,.82)";

header.style.boxShadow="none";

}

});

// Reveal Animation

const revealElements=document.querySelectorAll(

".feature-card,.journey-card,.stat-card,.testimonial-card,.faq-card,.partner-grid div"

);

const revealObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

revealObserver.unobserve(entry.target);

}

});

},{

threshold:.15

});

revealElements.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(60px)";

el.style.transition=".8s ease";

revealObserver.observe(el);

});

// Counter Animation

const counters=document.querySelectorAll(".stat-card h2,.hero-info h2");

const counterObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(!entry.isIntersecting) return;

const counter=entry.target;

const text=counter.innerText;

const number=parseInt(text.replace(/\D/g,""));

const suffix=text.replace(/[0-9]/g,"");

let value=0;

const speed=Math.max(15,Math.floor(2000/number));

const timer=setInterval(()=>{

value++;

counter.innerText=value+suffix;

if(value>=number){

counter.innerText=text;

clearInterval(timer);

}

},speed);

counterObserver.unobserve(counter);

});

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});

// Back To Top Button

const topBtn=document.createElement("button");

topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("show");

}else{

topBtn.classList.remove("show");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

console.log("SparkPath Ready 🚀");

// =========================
// SPARKPATH SCRIPT PART 2
// =========================

// Toast Notification

function showToast(message){

const old=document.querySelector(".toast");

if(old){
old.remove();
}

const toast=document.createElement("div");

toast.className="toast";

toast.innerText=message;

document.body.appendChild(toast);

setTimeout(()=>{
toast.classList.add("show");
},100);

setTimeout(()=>{
toast.classList.remove("show");
setTimeout(()=>{
toast.remove();
},400);
},2500);

}

// Welcome Message

window.addEventListener("load",()=>{

setTimeout(()=>{
showToast("🚀 Welcome to SparkPath");
},600);

});


// FAQ Accordion

document.querySelectorAll(".faq-card").forEach(card=>{

const answer=card.querySelector("p");

if(answer){

answer.style.display="none";

}

card.onclick=()=>{

document.querySelectorAll(".faq-card p").forEach(item=>{

if(item!==answer){
item.style.display="none";
}

});

if(answer){

answer.style.display=
answer.style.display==="block"
?"none"
:"block";

}

};

});

// Hero Typing Effect

const heroTitle=document.querySelector(".hero h1 span");

if(heroTitle){

const words=[

"With AI",

"Faster",

"Smarter",

"Successfully"

];

let wordIndex=0;

setInterval(()=>{

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

heroTitle.style.opacity="0";

setTimeout(()=>{

heroTitle.innerText=words[wordIndex];

heroTitle.style.opacity="1";

},250);

},2200);

}

// Loading Animation

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

console.log("SparkPath Script Part 2 Loaded");


// =========================
// SPARKPATH SCRIPT PART 3
// =========================


// Mobile Menu System

const navbar=document.querySelector(".navbar");

if(navbar){

const menuBtn=document.createElement("button");

menuBtn.className="menu-btn";

menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';

navbar.insertBefore(menuBtn,navbar.children[1]);


menuBtn.onclick=()=>{

document.querySelector("nav").classList.toggle("mobile-open");

menuBtn.innerHTML=
document.querySelector("nav").classList.contains("mobile-open")
?
'<i class="fa-solid fa-xmark"></i>'
:
'<i class="fa-solid fa-bars"></i>';

};

}



// Button Click Animation

document.querySelectorAll(
".primary-btn,.secondary-btn,.launch-btn"
)
.forEach(btn=>{


btn.addEventListener("click",()=>{

btn.style.transform="scale(.95)";


setTimeout(()=>{

btn.style.transform="";

},150);


});


});




// Dynamic Copyright Year


const copyright=document.querySelector(".copyright");


if(copyright){

const year=new Date().getFullYear();

copyright.innerHTML=
`© ${year} SparkPath • Empowering Future Entrepreneurs Through AI`;

}




// Scroll Progress Bar


const progress=document.createElement("div");

progress.className="scroll-progress";


document.body.appendChild(progress);



window.addEventListener("scroll",()=>{


const height=
document.documentElement.scrollHeight-
document.documentElement.clientHeight;


const progressWidth=
(window.scrollY/height)*100;


progress.style.width=
progressWidth+"%";


});




// Hero Parallax Effect


const hero=document.querySelector(".hero");


window.addEventListener("scroll",()=>{


if(hero){

let offset=
window.scrollY*0.25;


hero.style.backgroundPosition=
`85% calc(50% + ${offset}px)`;


}


});




// Lazy Loading Images


document.querySelectorAll("img")
.forEach(img=>{


img.setAttribute(
"loading",
"lazy"
);


});




// Card 3D Hover Effect


const cards=document.querySelectorAll(
".feature-card,.testimonial-card,.journey-card"
);


cards.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


const rect=
card.getBoundingClientRect();


const x=
e.clientX-rect.left;


const y=
e.clientY-rect.top;



const rotateX=
((y-rect.height/2)/20)*-1;


const rotateY=
(x-rect.width/2)/20;



card.style.transform=
`
perspective(700px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
`;



});



card.addEventListener(
"mouseleave",
()=>{


card.style.transform="";


});


});




// Keyboard Shortcut


document.addEventListener(
"keydown",
(e)=>{


// Ctrl + K opens platform

if(e.ctrlKey && e.key==="k"){

e.preventDefault();

window.location.href="dashboard.html";

}



// Home shortcut

if(e.key==="Home"){

window.scrollTo({

top:0,

behavior:"smooth"

});

}


});




// External Link Warning


document.querySelectorAll(
'a[target="_blank"]'
)
.forEach(link=>{


link.addEventListener(
"click",
()=>{


showToast(
"Opening external resource 🚀"
);


});


});




// Fake AI Processing Loader


function aiLoading(button){


if(!button)return;


const original=
button.innerHTML;


button.innerHTML=
`
<i class="fa-solid fa-spinner fa-spin"></i>
 Processing...
`;

button.disabled=true;



setTimeout(()=>{


button.innerHTML=
original;


button.disabled=false;


showToast(
"AI Analysis Completed 🤖"
);


},2000);



}




// Attach AI Loader


document.querySelectorAll(
".feature-card a"
)
.forEach(link=>{


link.addEventListener(
"click",
()=>{


if(
link.innerText.includes("Validate")||
link.innerText.includes("Generate")
){

aiLoading(link);


}


});


});




// Network Status


window.addEventListener(
"offline",
()=>{

showToast(
"⚠️ Internet connection lost"
);

});


window.addEventListener(
"online",
()=>{

showToast(
"✅ Connection restored"
);

});




// Console Branding


console.log(
`
⚡ SparkPath AI Entrepreneurship Platform

🚀 Build Ideas
🤖 Validate With AI
📈 Grow Startups

System Status: Online
`
);



// =========================
// END OF SPARKPATH SCRIPT
// =========================