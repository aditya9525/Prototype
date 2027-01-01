(()=>{
 const track=$('#campus-track'),pages=$('.campus-pages'),status=$('.campus-status')
 const order=[3,0,1,5,4,2]
 for(const id of order){
   const [name,city]=colleges[id]
   const tile=document.createElement('button')
   tile.className='campus-tile'
   tile.setAttribute('aria-label','View courses at '+name+', '+city)
   tile.innerHTML='<img loading="lazy" draggable="false" src="campus'+id+'.webp" alt=""><strong>'+city+'</strong><span>'+name+'</span>'
   tile.onclick=()=>profile(id)
   track.append(tile)
 }
 const tiles=[...track.children]
 let active=0,target=0,last=0,settle
 const position=i=>tiles[i].offsetLeft-tiles[0].offsetLeft
 function mark(index){
   active=index
   Array.from(pages.children).forEach((button,i)=>button.setAttribute('aria-current',String(i===index)))
   status.textContent=tiles.length-last===1?'Campus '+(index+1)+' of '+tiles.length:'Showing campuses '+(index+1)+' to '+(index+tiles.length-last)+' of '+tiles.length
 }
 function go(i){
   target=(i+last+1)%(last+1)
   track.scrollTo({left:position(target),behavior:motion.matches?'instant':'smooth'})
 }
 function layout(){
   const visible=Number(getComputedStyle(track).getPropertyValue('--visible'))
   last=tiles.length-visible
   pages.replaceChildren()
   for(let i=0;i<=last;i++){
     const button=document.createElement('button')
     button.setAttribute('aria-label','Show campuses starting with '+colleges[order[i]][1])
     button.onclick=()=>go(i)
     pages.append(button)
   }
   target=Math.min(active,last)
   track.scrollLeft=position(target)
   mark(target)
 }
 $('.campus-controls button:first-child').onclick=()=>go(target-1)
 $('.campus-controls button:last-child').onclick=()=>go(target+1)
 track.addEventListener('scroll',()=>{
   clearTimeout(settle)
   settle=setTimeout(()=>{
     const next=Math.min(last,Math.max(0,Math.round(track.scrollLeft/position(1))))
     target=next
     if(next!==active)mark(next)
   },90)
 },{passive:true})
 track.addEventListener('keydown',e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault()
   const index=(tiles.indexOf(e.target)+(e.key==='ArrowRight'?1:-1)+tiles.length)%tiles.length
   tiles[index].focus({preventScroll:true})
   if(index<active)go(index)
   else if(index>=active+tiles.length-last)go(index-tiles.length+last+1)
 })
 new ResizeObserver(layout).observe(track)
})()
