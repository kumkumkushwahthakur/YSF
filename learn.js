const buttons =
document.querySelectorAll(".filters button");


const courses =
document.querySelectorAll(".course-card");



buttons.forEach(btn=>{


btn.onclick=()=>{


buttons.forEach(b=>
b.classList.remove("active")
);


btn.classList.add("active");



let category =
btn.innerText;



courses.forEach(course=>{


if(category==="All" ||
course.dataset.category===category){


course.style.display="block";


}

else{


course.style.display="none";


}



});


};


});







document.querySelectorAll(
".course-card button"
)
.forEach(btn=>{


btn.onclick=()=>{


btn.innerText="Learning Started ✓";


btn.style.background="#16a34a";


};


});






document.getElementById("aiBtn")
.onclick=()=>{


alert(
"🤖 AI Mentor: Recommended path - Startup Fundamentals → Validation → MVP → Funding"
);


};