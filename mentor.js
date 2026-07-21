const search =
document.getElementById("mentorSearch");


const mentors =
document.querySelectorAll(".mentor-card");



search.addEventListener("input",()=>{


let value =
search.value.toLowerCase();



mentors.forEach(card=>{


let text =
card.innerText.toLowerCase();



if(text.includes(value)){

card.style.display="block";

}

else{

card.style.display="none";

}


});


});






const filterButtons =
document.querySelectorAll(".filters button");



filterButtons.forEach(button=>{


button.onclick=()=>{


filterButtons.forEach(btn=>
btn.classList.remove("active")
);


button.classList.add("active");


let category =
button.innerText;



mentors.forEach(card=>{


if(category==="All" ||
card.dataset.category===category){


card.style.display="block";


}

else{


card.style.display="none";


}


});


};


});







document.querySelectorAll(
".mentor-card button"
)
.forEach(btn=>{


btn.onclick=()=>{


btn.innerHTML=
"Request Sent ✓";


btn.style.background="#16a34a";


};


});







document.getElementById("matchBtn")
.onclick=()=>{


alert(
"🤖 AI Match Found: Rahul Mehta - AI Startup Mentor"
);


};