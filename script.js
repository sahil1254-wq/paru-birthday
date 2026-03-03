const countEl = document.getElementById("count");
const mainEl = document.getElementById("main");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const music = document.getElementById("music");
const flame = document.getElementById("flame");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let counter = 3;

let countdown = setInterval(()=>{
  counter--;
  if(counter>0){
    countEl.innerHTML=counter;
  }
  else if(counter===0){
    countEl.innerHTML="💥";
  }
  else{
    clearInterval(countdown);
    countEl.style.display="none";
    mainEl.style.display="block";
    startCelebration();
  }
},1000);


// Celebration
function startCelebration(){

  music.play().catch(()=>{});

  for(let i=0;i<15;i++){
    let b=document.createElement("div");
    b.className="balloon";
    b.style.left=Math.random()*100+"%";
    b.style.background="hsl("+Math.random()*360+",70%,60%)";
    document.body.appendChild(b);
  }

  setInterval(firework,800);

  startSlideshow();
}


// Fireworks
function firework(){
  const x=Math.random()*canvas.width;
  const y=Math.random()*canvas.height/2;
  for(let i=0;i<50;i++){
    ctx.beginPath();
    ctx.arc(x,y,3,0,Math.PI*2);
    ctx.fillStyle="hsl("+Math.random()*360+",100%,50%)";
    ctx.fill();
  }
}


// Slideshow (2–5 photos supported)
const photos=[
  "photo1.jpg",
  "photo2.jpg",
  "photo3.jpg",
  "photo4.jpg",
  "photo5.jpg"
];

let index=0;

function startSlideshow(){
  setInterval(()=>{
    index++;
    if(index>=photos.length){
      index=0;
    }
    document.getElementById("slideImg").src=photos[index];
  },2000);
}


// Cake Cut Button
function cutCake(){
  flame.style.display="none";
  alert("🎉 Cake Cut! Happy Birthday Paru 🎂");
}
