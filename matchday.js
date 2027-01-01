const id = k => document.getElementById(k)
const clip = id('play')
const cue = on => {
 id('caption').textContent=on?'Pause replay':clip.ended?'Replay tackle':clip.currentTime?'Resume replay':'Play tackle replay'
 id('symbol').classList.toggle('active',on)
}
id('watch').onclick=async()=>{
 if(!clip.paused)return clip.pause()
 try{await clip.play()}catch{location.href=clip.querySelector('source').src}
}
clip.onplaying=()=>cue(true)
clip.onpause=clip.onended=()=>cue(false)
clip.ontimeupdate=()=>document.querySelector('.clock').style.width=(100*clip.currentTime/clip.duration||0)+'%'
const picks=Array.from(document.querySelectorAll('.pick'))
let index=0
function show(i){
 index=(i+picks.length)%picks.length
 const p=picks[index].dataset
 for(const [j,b] of picks.entries())b.setAttribute('aria-pressed',index===j)
 id('shot').src=p.image
 id('shot').alt=p.alt
 id('desc').textContent=p.copy
 id('tag').textContent=p.tag
}
picks.forEach((b,i)=>b.onclick=()=>show(i))
id('next').onclick=()=>show(index+1)
id('prev').onclick=()=>show(index-1)
const box=document.querySelector('dialog')
id('zoom').onclick=()=>{
 id('big').src=id('shot').src
 id('big').alt=id('shot').alt
 box.showModal()
}
box.onclick=()=>box.close()
let start
id('zoom').ontouchstart=e=>{start=e.touches[0].clientX}
id('zoom').ontouchend=e=>{
 const dx=start-e.changedTouches[0].clientX
 if(Math.abs(dx)>45){e.preventDefault();show(index+Math.sign(dx))}
}
const clubs=document.querySelectorAll('.team')
for(const btn of clubs)btn.onclick=()=>{
 for(const k of clubs)k.setAttribute('aria-pressed',btn===k)
 const cur=btn.dataset
 id('name').textContent=cur.name
 id('player').textContent=cur.player
 id('line').textContent=cur.line
 id('face').src='assets/club-'+cur.id+'.webp'
 id('face').alt=cur.name+' player'
}
