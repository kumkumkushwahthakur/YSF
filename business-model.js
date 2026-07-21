const aiBtn =
document.getElementById("aiBtn");


aiBtn.onclick=()=>{


let suggestions=[

"Focus on solving a specific customer pain point",

"Identify your first 100 customers",

"Create multiple revenue channels",

"Reduce unnecessary startup costs"

];


alert(
"🤖 AI Suggestion:\n\n"+
suggestions[
Math.floor(Math.random()*suggestions.length)
]

);


};







document.getElementById("save")
.onclick=()=>{


localStorage.setItem(

"businessModel",

JSON.stringify(

[...document.querySelectorAll("textarea")]
.map(x=>x.value)

)

);


alert(
"Business Model Saved Successfully 🚀"
);


};







document.getElementById("export")
.onclick=()=>{


alert(
"PDF Export Feature Coming Soon"
);


};