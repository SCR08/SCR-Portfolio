import React,{useRef,useEffect} from 'react'

// Equally spaced points along open paths keep each silhouette legible as it changes.
const shapes=[
 [[20,25],[180,25],[180,140],[20,140],[20,25],[20,50],[180,50]],
 [[60,39],[15,80],[60,121],null,[120,20],[80,140],null,[140,39],[185,80],[140,121]],
 [[15,130],[185,130],[185,100],null,[15,130],[15,100],null,[100,108],[100,20],[55,65],null,[100,20],[145,65]],
 [[18,28],[182,28],[182,135],[18,135],[18,28],[100,96],[182,28]]
]
function sample(path){
  let total=0
  const edges=[]
  path.forEach((p,i)=>{
    const prev=path[i-1]
    if(!prev||!p)return
    const length=Math.hypot(p[0]-prev[0],p[1]-prev[1])
    edges.push({p,prev,start:total,length})
    total+=length
  })
  return Array.from({length:165},(_,i)=>{
    const offset=i*total/165
    const {p,prev,start,length}=edges.find(e=>offset<e.start+e.length)
    return p.map((x,k)=>prev[k]+(x-prev[k])*(offset-start)/length)
  })
}
const frames=shapes.map(sample)
export default function Diagram({active}){
  const canvas=useRef()
  const current=useRef(frames[0])
  useEffect(()=>{
    const ctx=canvas.current.getContext('2d')
    ctx.setTransform(3,0,0,3,0,0)
    ctx.fillStyle=getComputedStyle(canvas.current).color
    const initial=current.current
    const start=performance.now()
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let id
    function paint(now){
      const t=reduced?1:Math.min(1,(now-start)/620)
      const mix=t*t*(3-2*t)
      ctx.clearRect(0,0,200,160)
      current.current=frames[active].map((point,i)=>{
        const [x,y]=point.map((v,k)=>initial[i][k]*(1-mix)+v*mix+Math.sin(t*Math.PI)*Math.cos(7*i+4*k)*15)
        ctx.beginPath()
        ctx.arc(x,y,1.1,0,Math.PI*2)
        ctx.fill()
        return [x,y]
      })
      if(t<1)id=requestAnimationFrame(paint)
    }
    id=requestAnimationFrame(paint)
    return ()=>cancelAnimationFrame(id)
  },[active])
  return <canvas aria-hidden="true" width="600" height="480" ref={canvas}/>
}
