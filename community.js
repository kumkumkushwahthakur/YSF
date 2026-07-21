const postBtn =
document.getElementById("postBtn");


const postInput =
document.getElementById("postInput");


const posts =
document.getElementById("posts");




postBtn.onclick=()=>{


let text =
postInput.value.trim();



if(text===""){

alert(
"Write something first"
);

return;

}



let post=document.createElement("div");


post.className="post-card";


post.innerHTML=

`

<div class="user">

<img src="https://i.pravatar.cc/80?img=60">

<div>

<h3>
You
</h3>

<span>
Entrepreneur
</span>

</div>

</div>


<p>
${text}
</p>


<div class="actions">

<button class="like">
❤️ Like
</button>


<button>
💬 0 Comments
</button>

</div>

`;



posts.prepend(post);


postInput.value="";


};







document.addEventListener(
"click",
(e)=>{


if(
e.target.classList.contains("like")
){


e.target.innerHTML="❤️ Liked";

e.target.style.background="#16a34a";

e.target.style.color="white";


}


});






document.getElementById("aiCommunity")
.onclick=()=>{


alert(
"🤖 AI Suggestion: Join AI Startup and Product Building groups."
);


};