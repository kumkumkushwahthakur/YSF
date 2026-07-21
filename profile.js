const editBtn =
document.getElementById("editBtn");


editBtn.onclick=()=>{


if(editBtn.innerText==="Edit Profile"){


editBtn.innerText="Save Profile";


alert(
"Profile editing enabled"
);


}

else{


editBtn.innerText="Edit Profile";


alert(
"Profile updated successfully 🚀"
);


}

};