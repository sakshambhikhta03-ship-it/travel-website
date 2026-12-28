let cardcontainer = document.getElementById("card-container2");
let morebtn = document.getElementById("more-btn");
let lessbtn = document.getElementById("less-btn");

function Loadmore(){

morebtn.addEventListener("click",()=>{

cardcontainer.style.display="flex"


})

lessbtn.addEventListener("click",()=>{


cardcontainer.style.display="none"

})

}

Loadmore();