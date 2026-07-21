const search =
document.getElementById("search");


const cards =
document.querySelectorAll(".fund-card");



search.onkeyup=()=>{


let value =
search.value.toLowerCase();



cards.forEach(card=>{


if(card.innerText.toLowerCase().includes(value))

card.style.display="block";

else

card.style.display="none";


});


};






document.getElementById("calculate")
.onclick=()=>{


let amount =
document.getElementById("amount").value;



document.getElementById("result").innerHTML=

"Recommended Funding Strategy: Raise ₹"+amount+
" through grants + investors";


};