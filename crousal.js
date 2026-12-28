let images = document.querySelectorAll(".slider img");
let next = document.getElementById("next-btn");
let prev = document.getElementById("prev-btn");
let container = document.getElementById("slider");

container.style.transition="transform 2s ease-in-out" ;

let totalimg = images.length;
let count = 0;


next.addEventListener("click",()=>{

if(count === totalimg -1){

count = 0;

}

else{

count++;

}


container.style.transform=`translateX(-${count * 100 }%)`;

});


prev.addEventListener("click",()=>{

if(count === 0){

   count = totalimg -1;

}
else{

count--;

}

container.style.transform=`translateX(${count * -100 }%)`;
 
});