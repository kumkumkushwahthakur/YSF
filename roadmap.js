const checkboxes =
document.querySelectorAll(
".step input"
);



const progressBar =
document.getElementById(
"progressBar"
);


const progressText =
document.getElementById(
"progressText"
);



function updateProgress(){


let total =
checkboxes.length;


let completed =
0;



checkboxes.forEach(box=>{

if(box.checked){

completed++;

}

});



let percent =
Math.round(
(completed/total)*100
);



progressBar.style.width =
percent+"%";


progressText.innerText =
percent+"% Completed";


}



checkboxes.forEach(box=>{

box.addEventListener(
"change",
updateProgress
);

});





document.getElementById(
"aiRoadmap"
)
.onclick=()=>{


alert(

"🤖 AI Generated Roadmap:\n\n"+
"Week 1: Customer Research\n"+
"Week 2: Prototype Building\n"+
"Week 3: User Testing\n"+
"Week 4: Launch Preparation"

);


};