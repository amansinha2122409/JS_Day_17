const drpdwn = document.querySelector("#Fruits");

const bttn = document.querySelector("#shwbttn");
const otpt = document.querySelector("#output");

bttn.addEventListener("click",() => {
    const SelectValue= drpdwn.value;
    otpt.textContent = `This is ${SelectValue} Fruits`
});

function clck()
{
    var e=document.getElementById("hh1")
    e.innerHTML="MERN STACK";
}
var data=document.querySelector("#hh1");
const sh = document.querySelector("#Sh");
sh.textContent = `${data.value}`

