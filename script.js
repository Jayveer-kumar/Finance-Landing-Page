const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
  });

//   Home Page JS
const hbtn=document.getElementById('hamburger'),hmenu=document.getElementById('mobileMenu');
hbtn.addEventListener('click',()=>{hbtn.classList.toggle('open');hmenu.classList.toggle('open');});
 
const canvas=document.getElementById('graphCanvas');
const ctx=canvas.getContext('2d');
function resizeCanvas(){canvas.width=canvas.offsetWidth*window.devicePixelRatio;canvas.height=64*window.devicePixelRatio;ctx.scale(window.devicePixelRatio,window.devicePixelRatio);}
resizeCanvas();
window.addEventListener('resize',()=>{resizeCanvas();drawGraph(progress);});
const points=[30,45,35,55,42,68,52,74,60,82,70,90,78,96,85,100,88,95,92,100];
let progress=0;
function drawGraph(p){
  const W=canvas.offsetWidth,H=64;
  ctx.clearRect(0,0,W,H);
  const count=Math.max(2,Math.floor(p*points.length));
  const visible=points.slice(0,count);
  const step=W/(points.length-1);
  const grad=ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,'rgba(5,35,5,0.18)');grad.addColorStop(1,'rgba(5,35,5,0)');
  ctx.beginPath();
  visible.forEach((v,i)=>{const x=i*step,y=H-(v/100)*H*0.85;if(i===0){ctx.moveTo(x,y);}else{const px=(i-1)*step,py=H-(visible[i-1]/100)*H*0.85;ctx.bezierCurveTo(px+step*0.4,py,x-step*0.4,y,x,y);}});
  const lx=(visible.length-1)*step,ly=H-(visible[visible.length-1]/100)*H*0.85;
  ctx.lineTo(lx,H);ctx.lineTo(0,H);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
  ctx.beginPath();
  visible.forEach((v,i)=>{const x=i*step,y=H-(v/100)*H*0.85;if(i===0){ctx.moveTo(x,y);}else{const px=(i-1)*step,py=H-(visible[i-1]/100)*H*0.85;ctx.bezierCurveTo(px+step*0.4,py,x-step*0.4,y,x,y);}});
  ctx.strokeStyle='#052305';ctx.lineWidth=2;ctx.stroke();
  if(visible.length>1){ctx.beginPath();ctx.arc(lx,ly,4,0,Math.PI*2);ctx.fillStyle='#052305';ctx.fill();ctx.beginPath();ctx.arc(lx,ly,2,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();}
}
function animate(){progress+=0.018;if(progress>=1){progress=1;drawGraph(1);return;}drawGraph(progress);requestAnimationFrame(animate);}
setTimeout(()=>animate(),400);

// About us
const line = document.querySelector('.line');

    window.addEventListener('scroll', () => {
      const pos = line.getBoundingClientRect().top;
      const screen = window.innerHeight;

      if (pos < screen - 50) {
        line.style.animation = "growLine 2s ease forwards";
      }
    });


    // Faq Script
     const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });