// let offertime = new Date("december 31,2026 23:59:59").getTime();

// let timer = document.getElementById("navtimer");


// function updatetimer(){

// let now = Date.now();

// let timeleft = offertime - now;


// if(timeleft <=0){

//     clearInterval(timeinterval);
//     timer.textContent = "offer ended";

//     return;

// }


// const days = Math.floor((timeleft/(1000*60*60*24)));
// const hour = Math.floor((timeleft/(1000 * 60 * 60)%24));
// const minute = Math.floor((timeleft/(1000*60)) % 60);
// const seconds = Math.floor((timeleft/1000)%60);


// timer.textContent =` ${days}d  ${hour}h ${minute}m ${seconds}s`;

// }

// updatetimer();

// let timeinterval = setInterval(updatetimer,1000);






let offertime = new Date("December 31,2026 23:59:59").getTime();

let timer =document.getElementById('navtimer');

let timeinterval = setInterval(() => {
    
let nowdate = Date.now();
let timeleft = offertime - nowdate;

if(timeleft <= 0){

clearInterval(timeinterval);
timer.textContent = "offer-ended";
return;

}

const days = String(Math.floor(timeleft/(1000*60*60*24))).padStart(3,"0");
const hours = String(Math.floor((timeleft/(1000*60*60))%24)).padStart(2,"0");
const minutes = String(Math.floor((timeleft/(1000*60))%60)).padStart(2,"0");
const seconds = String(Math.floor((timeleft/1000)%60)).padStart(2,"0");

timer.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;

}, 1000);














































































