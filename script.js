// --- Floating Particle Background ---
const canvas = document.getElementById("neon-bg");
if(canvas){
  const ctx = canvas.getContext("2d");
  let particles = [];
  const colors = ["#ff00cc","#00ffff","#3333ff","#ffdd00"];

  function resizeCanvas(){ canvas.width=window.innerWidth; canvas.height=window.innerHeight; }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor(){
      this.x=Math.random()*canvas.width;
      this.y=Math.random()*canvas.height;
      this.radius=Math.random()*3+1;
      this.color=colors[Math.floor(Math.random()*colors.length)];
      this.speedX=(Math.random()-0.5)*0.8;
      this.speedY=(Math.random()-0.5)*0.8;
    }
    draw(){
      ctx.beginPath();
      ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);
      ctx.shadowColor=this.color;
      ctx.shadowBlur=15;
      ctx.fillStyle=this.color;
      ctx.fill();
    }
    update(){
      this.x+=this.speedX; this.y+=this.speedY;
      if(this.x<0||this.x>canvas.width) this.speedX*=-1;
      if(this.y<0||this.y>canvas.height) this.speedY*=-1;
      this.draw();
    }
  }

  function initParticles(){ particles=[]; for(let i=0;i<80;i++){ particles.push(new Particle()); } }
  initParticles();

  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>p.update());
    requestAnimationFrame(animate);
  }
  animate();
}

// --- Input Glow on Focus ---
document.querySelectorAll(".input-group input").forEach(input=>{
  input.addEventListener("focus",()=>{ input.style.boxShadow="0 0 10px #ff00cc,0 0 20px #00ffff"; });
  input.addEventListener("blur",()=>{ input.style.boxShadow="none"; });
});

// --- Lottie animation for signup page ---
const animationContainer = document.getElementById("lottie-box");
const signupForm = document.getElementById("signup-form");

if(animationContainer && signupForm){
  const animation = lottie.loadAnimation({
    container: animationContainer,
    renderer: 'svg',
    loop: false,
    autoplay: true,
    path: 'https://assets10.lottiefiles.com/packages/lf20_1pxqjqps.json' // boy/girl opens box
  });
// Show form after 5 seconds if animation fails
setTimeout(() => {
    if (signupForm.style.opacity === '0') {
        signupForm.style.opacity = 1;
    }
}, 5000);

  animation.addEventListener('complete',()=>{
    signupForm.style.opacity=1;
  });
}
