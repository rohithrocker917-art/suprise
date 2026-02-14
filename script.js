function unlock(){
if(pass.value=="love"){
lock.style.display="none";
main.style.display="block";
}
else alert("Wrong password 😜");
}

function yes(){
create("❤️",30);
create("🎈",20);
create("🌹",20);
fireworks();
window.open("https://wa.me/?text=I%20said%20YES%20❤️");
}

function no(){
alert("No not allowed 😘");
}

function create(icon,count){
for(let i=0;i<count;i++){
let d=document.createElement("div");
d.innerHTML=icon;
d.className="heart";
d.style.left=Math.random()*100+"%";
document.body.appendChild(d);
setTimeout(()=>d.remove(),5000);
}
}

function fireworks(){
for(let i=0;i<40;i++){
let f=document.createElement("div");
f.innerHTML="✨";
f.style.position="fixed";
f.style.left=Math.random()*100+"%";
f.style.top=Math.random()*100+"%";
document.body.appendChild(f);
setTimeout(()=>f.remove(),1000);
}
}

function loadPhotos(e){
for(let f of e.target.files){
let img=document.createElement("img");
img.src=URL.createObjectURL(f);
gallery.appendChild(img);
}
}

setInterval(()=>{
create("❤️",3);
},1500);

// countdown
setInterval(()=>{
let d=new Date(date.value);
let now=new Date();
let diff=d-now;
countdown.innerHTML=Math.floor(diff/(1000*60*60*24))+" Days Together ❤️";
},1000);
