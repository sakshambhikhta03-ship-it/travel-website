// let form = document.getElementById("form-container");
// let buttoninfos = document.querySelectorAll(".btn-info");
// let closebtn = document.getElementById("close-btn");
// let formcontainer = document.getElementById("dialog-form-container");
// let formdiv = document.getElementsByClassName("dialog-form-container-div");
// let forminput = document.querySelectorAll(".dialog-form-container-input");

// function Popup(){

// buttoninfos.forEach(button=>{

//     button.addEventListener("click",()=>{

// form.showModal();

// Object.assign(form.style,{

// display:"flex",
// flexDirection:"column",
// alignItems:"center",
// justifyContent:"center",
// background:"transparent",
// border:"none",
// width:"100%",
// height:"100%",


// })

// Object.assign(formcontainer.style,{

// display:"flex",
// flexDirection:"column",
// gap:"20px",
// background:"white",
// padding:"20px",
// borderRadius:"10px",
// width:"30%",

// })

// // Object.assign(formdiv.style,{

// // display: "flex",
// //     flexDirection: "column",
// //     gap:"10px",

// // })

// // Object.assign(forminput.style,{

// // borderRadius:"20px",
// // height:"30px",
// // padding: "0 0 0 10px",
// // border:"1px solid rgb(176, 176, 176)",

// // })



// });

// })



// closebtn.addEventListener("click",()=>{

// form.close();
// form.reset
// form.style.display="none";



// });

// };

// Popup();





























let form = document.getElementById("form-container");
let closebtn = document.getElementById("form-close");

function Popup(){

setTimeout(() => {
    
form.showModal();

},5000);

closebtn.addEventListener("click",()=>{

form.close();    
form.style.display = "none";


})

}

Popup();




