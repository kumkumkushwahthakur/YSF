const button =
document.getElementById("analyzeBtn");


const loading =
document.getElementById("loading");


const result =
document.getElementById("result");


const idea =
document.getElementById("ideaInput");



button.onclick=()=>{


if(idea.value.trim()===""){


alert(
"Please enter your startup idea first."
);


return;


}



loading.style.display="block";

button.disabled=true;



setTimeout(()=>{


loading.style.display="none";


result.style.display="block";


button.disabled=false;



document.getElementById(
"recommendation"
).innerHTML=


`
Your idea:

<b>${idea.value}</b>

<br><br>

AI Analysis:

This idea has good market potential.
Start with customer interviews,
build a minimum viable product,
and test demand before scaling.

`;



result.scrollIntoView({

behavior:"smooth"

});



},2500);



};