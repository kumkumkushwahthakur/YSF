// Dashboard AI Button

const aiButton=document.querySelector(".ai-box button");


aiButton.onclick=()=>{


aiButton.innerHTML=
`
<i class="fa-solid fa-spinner fa-spin"></i>
 Thinking...
`;


setTimeout(()=>{


aiButton.innerHTML="Generate Strategy";


alert(
"🤖 AI Strategy Generated Successfully!"
);


},2000);


};




// Animate Progress

window.onload=()=>{


const bar=document.querySelector(".progress div");


bar.style.width="0%";


setTimeout(()=>{


bar.style.width="70%";


},300);


};