const activeEffects=new Set()
let effectFrame=0,previousTime=0
function drawEffects(now){
  if(now-previousTime>25){
    const delta=Math.min(.05,(now-previousTime)/1000)
    previousTime=now
    activeEffects.forEach(effect=>effect.draw(delta,now))
  }
  effectFrame=activeEffects.size&&!motion.matches?requestAnimationFrame(drawEffects):0
}
function resumeEffects(){
  if(!effectFrame&&!motion.matches&&activeEffects.size)effectFrame=requestAnimationFrame(drawEffects)
}
const tangerine='#FF781F',iceLight='#F3F7FF',whiteHot='#FFFFFF'
const sprites=new Map()
function sprite(color){
  if(!sprites.has(color)){
    const tile=document.createElement('canvas')
    tile.width=tile.height=48
    const paint=tile.getContext('2d'),gradient=paint.createRadialGradient(24,24,0,24,24,24)
    for(const [radius,alpha] of [[0,'ff'],[.15,'be'],[.46,'37'],[1,'00']])gradient.addColorStop(radius,color+alpha)
    paint.fillStyle=gradient
    paint.fillRect(0,0,48,48)
    sprites.set(color,tile)
  }
  return sprites.get(color)
}
function field(host){
  const canvas=document.createElement('canvas')
  canvas.className='sparks'
  canvas.setAttribute('aria-hidden','true')
  host.append(canvas)
  const ctx=canvas.getContext('2d'),points=[]
  let w,h
  new ResizeObserver(()=>{
    const ratio=Math.min(devicePixelRatio,1.5)
    w=host.clientWidth;h=host.clientHeight
    canvas.width=w*ratio;canvas.height=h*ratio
    ctx.setTransform(ratio,0,0,ratio,0,0)
    ctx.globalCompositeOperation='lighter'
  }).observe(host)
  function add(x,y,vx,vy,color,size,life,gravity=0,line=false){
    if(points.length<320)points.push({x,y,vx,vy,color,size,life,gravity,line,start:life})
  }
  function burst(x,y,count,speed){
    for(let i=0;i<count;i++){
      const angle=Math.PI*2*i/count,velocity=speed*(.42+.58*Math.random())
      add(x,y,Math.cos(angle)*velocity,Math.sin(angle)*velocity-speed*.23,i%5===0?iceLight:i%3===0?whiteHot:tangerine,7,Math.random()*.47+.4,speed*1.45,true)
    }
  }
  const ring=host.querySelector('.ring')
  function draw(dt,now){
    if(!w)return
    const box=host.getBoundingClientRect()
    ctx.clearRect(0,0,w,h)
    if(Math.random()<.48)add(Math.random()*w,h,Math.random()*26-13,-35-Math.random()*60,Math.random()<.6?tangerine:iceLight,3+Math.random()*4,2+Math.random()*3)
    if(ring){
      const b=ring.getBoundingClientRect(),cx=b.left-box.left+b.width/2,cy=b.top-box.top+b.height/2
      for(let j=0;j<5;j++){
        const a=now*.002+j*1.257+Math.random()*.3,r=b.width*.55
        add(cx+Math.cos(a)*r,cy+Math.sin(a)*r,Math.cos(a)*14,-15+Math.sin(a)*12,j%2?iceLight:tangerine,7+Math.random()*8,.35)
      }
    }
    for(let i=points.length-1;i>=0;i--){
      const p=points[i]
      p.life-=dt
      if(p.life<=0){points.splice(i,1);continue}
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.gravity*dt
      const f=p.life/p.start,r=p.size*(.4+.6*f)
      ctx.globalAlpha=f*.86
      ctx.drawImage(sprite(p.color),p.x-r,p.y-r,r*2,r*2)
      if(p.line){
        ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.05,p.y-p.vy*.05)
        ctx.strokeStyle=p.color;ctx.lineWidth=1.6;ctx.stroke()
      }
    }
  }
  const effect={draw,burst}
  function clear(){points.length=0;ctx.clearRect(0,0,w,h)}
  new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){activeEffects.add(effect);resumeEffects()}
    else{activeEffects.delete(effect);clear()}
  }).observe(host)
  motion.addEventListener('change',()=>{clear();resumeEffects()})
  return effect
}
const badgeFire=field(prep)

function fireTask(input,complete){
  const box=prep.getBoundingClientRect(),b=input.getBoundingClientRect()
  badgeFire.burst(b.left-box.left+11,b.top-box.top+11,18,75)
  if(!complete)return
  ;[[.18,.33],[.78,.35],[.47,.55],[.86,.72],[.27,.58]].forEach(([x,y],i)=>{
    setTimeout(()=>{
      if(!motion.matches&&activeEffects.has(badgeFire)&&tasks.every(t=>t.checked))
        badgeFire.burst(x*prep.clientWidth,y*prep.clientHeight,46,prep.clientWidth<600?120:185)
    },120+i*245)
  })
}
