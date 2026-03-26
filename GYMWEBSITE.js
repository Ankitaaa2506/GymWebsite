let phpara=document.getElementById("phpara")
const p ="WORLD-CLASS EQUIPMENT FOR ELITE RESULTS"
let i = 0;
const speed = 200; 

function typeLetter() {
  if (i < p.length) {
phpara.innerHTML += p.charAt(i);
    i++;
    setTimeout(typeLetter, speed);
  }}
typeLetter();

let ph1=document.getElementById("ph1")
   
function effect1(){
    ph1.style.transform="translateX(350px)";

}
phpara.addEventListener("mousemove",()=>{
    setTimeout(effect1,1*1000);

});
