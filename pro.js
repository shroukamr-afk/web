function ale(){
    alert("welcome");
}
setTimeout(ale,2);
var i = 1;

function message(){
   console.log("Hello "+i);
   i++;}

setInterval(message, 1);
var j=1;
const button=document.getElementById('push');
function click(){
    console.log('!button clicked'+j);
    j++; }
 button.addEventListener('click',click) ;  
var button2=document.getElementById('background');
var k=2;
function BACK(){
    if (k%2==0){
    document.body.style.backgroundColor = 'black';}
    else{
       document.body.style.backgroundColor = 'white';} 
       k++;
    } 

button2.addEventListener('click',BACK) ; 





