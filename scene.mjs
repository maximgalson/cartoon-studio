import * as T from './three.module.min.js'
export function start(data){
 const W=data.width,H=W*16/9
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H
 const ctx=canvas.getContext('2d')
 const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,9/16,.04,45)
 scene.background=new T.Color(0x1d3942)
 scene.add(new T.HemisphereLight(0xfffaf0,0xcca0ae,1.9))
 for(const [color,power,x,y,z] of [[0xffe6c6,2.26,-4,7,5],[0x9fe5ff,2.58,4,4,-3],[0xffb257,1.6,-4,1,-1]]){
  let l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)
 }
 const ink=0x102536,white=0xfff4db,amber=0xff812e,mint=0x61d8be,coral=0xee4538
 const group=(parent,x=0,y=0,z=0)=>{let o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
 function put(p,geo,c,x,y,z){
  const m=new T.Mesh(geo,c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:.48}));m.position.set(x,y,z);p.add(m);return m
 }
 const sphere=new T.SphereGeometry(1,32,22)
 function ball(p,c,x,y,z,w,h=w,d=w){let o=put(p,sphere,c,x,y,z);o.scale.set(w,h,d);return o}
 function box(p,c,x,y,z,w,h,d,f=.05){
  const b=Math.min(w/2,h/2,d/2,f)
  if(b<.006)return put(p,new T.BoxGeometry(w,h,d),c,x,y,z)
  const X=w/2-b,Y=h/2-b,R=Math.min(X,Y,b*2)
  const s=new T.Shape()
  s.moveTo(-X+R,-Y);s.lineTo(X-R,-Y);s.quadraticCurveTo(X,-Y,X,-Y+R)
  s.lineTo(X,Y-R);s.quadraticCurveTo(X,Y,X-R,Y);s.lineTo(-X+R,Y)
  s.quadraticCurveTo(-X,Y,-X,Y-R);s.lineTo(-X,-Y+R);s.quadraticCurveTo(-X,-Y,-X+R,-Y)
  const geo=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelSize:b,bevelThickness:b,bevelSegments:5,curveSegments:6});geo.center()
  return put(p,geo,c,x,y,z)
 }
 function shadow(x,z,width){
  for(let i=0;i<6;i++)ball(scene,new T.MeshBasicMaterial({color:0x160e25,transparent:true,opacity:.08,depthWrite:false}),x,.003+i*.001,z,width*(1-.09*i),.003,.49-i*.037)
 }
 const flat=color=>new T.MeshBasicMaterial({color})
 box(scene,0x135559,0,2,-3,20,11,.2)
 for(let j=-13;j<14;j++)box(scene,0x236461,.43*j,2.5,-2.8,.388,9,.084)
 for(let y of [1.01,3.54]){
  box(scene,0xc17b4c,0,y,-2.15,10,.149,.86)
  for(let j=-6;j<=6;j++){
   let x=j*.578
   const c=[0xb96c47,0x189292,0xe3aa49,0xeee3c5,0x487b88][(j+8)%5]
   box(scene,c,x,y+.52,-2.19,.54,.903,.72)
   box(scene,white,x,y+.622,-1.81,.32,.153,.025)
   box(scene,ink,x,y+.319,-1.81,.226,.069,.023)
  }
 }
 box(scene,0xb86c43,0,-.158,0,11,.315,4.7)
 box(scene,0x663431,0,-1.952,0,11,3.31,4.42)
 for(let x=-5;x<6;x+=.31)box(scene,0x965139,x,-1.95,2.222,.23,3.287,.127)
 const glow=flat(0xffcc75)
 for(let x of [-1.87,1.87])box(scene,glow,x,2.329,-2.27,.063,2.327,.11)
 const actors={}
 for(const [key,side,col] of [['A',-1,amber],['B',1,mint]]){
  const x=1.063*side,root=group(scene,x,0,-.19)
  shadow(x,-.15,.85)
  for(let s of [-1,1]){
   box(root,ink,.222*s,.124,.046,.362,.246,.51,.077)
   box(root,col,.222*s,.182,.067,.37,.163,.515,.064)
   box(root,ink,.222*s,.344,-.018,.162,.29,.175)
  }
  const body=group(root,0,.39,0)
  box(body,col,0,.403,0,.971,.868,.797,.134)
  box(body,ink,0,.409,.409,.582,.31,.06)
  for(let j=0;j<3;j++)ball(body,flat(j===0?0xff6758:0xffe9aa),-.156+.154*j,.415,.453,.045)
  const head=group(body,0,key==='A'?1.548:1.291,0)
  box(head,col,0,0,0,1.535,1.271,1.036,.19)
  box(head,ink,0,0,.469,1.326,1.023,.224,.102)
  const eyes=[],pupils=[],brows=[],arms=[]
  for(let s of [-1,1]){
   ball(head,col,.748*s,0,0,.144,.261,.23)
   let o=group(head,.271*s,.074,.59)
   ball(o,flat(0xfff8de),0,0,0,.154,.197,.052)
   const pupil=ball(o,ink,0,0,.048,.086,.112,.032)
   ball(pupil,flat(0xffffff),-.22,.35,.869,.243)
   const brow=box(head,flat(col),.263*s,.348,.596,.307,.052,.045,.02)
   eyes.push(o);pupils.push(pupil);brows.push(brow)
   const arm=group(body,.493*s,.56,0)
   box(arm,ink,0,-.241,.04,.16,.512,.193)
   ball(arm,col,0,-.491,.108,.198,.194,.214);ball(arm,col,-s*.105,-.43,.231,.093)
   arms.push(arm)
  }
  box(head,ink,0,.763,0,.068,.302,.073)
  ball(head,key==='A'?coral:amber,0,.978,0,.123)
  const mouth=ball(head,flat(white),0,-.25,.592,.139,.028,.022)
  actors[key]={body,head,eyes,pupils,brows,arms,mouth,side}
 }
 shadow(0,1.01,1.014)
 const printer=group(scene,0,0,1.034)
 box(printer,0xf2dda0,0,.339,0,1.624,.654,.908,.119)
 box(printer,ink,0,.672,-.025,1.521,.167,.764,.074)
 box(printer,ink,0,.364,.459,1.214,.132,.061)
 ball(printer,coral,.516,.747,.126,.118,.074,.118)
 for(let i=0;i<18;i++)box(scene,white,-.074,.042+i*.019,1.93,1.063,.016,1.014,0).rotation.y=.128*Math.sin(i*28)
 const sheets=data.paper.map((time,i)=>{
  let o=group(scene)
  box(o,white,0,0,0,1.037,.018,1.068,0)
  for(let j=0;j<4;j++)box(o,j?0x68828d:0x178479,-.031,.011,.197-j*.139,j?.678:.821,.005,.041,0)
  return {o,time,i}
 })
 const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t))
 function text(s,y,n,color,bg){
  ctx.font='900 '+n+'px Arial, sans-serif'
  const w=ctx.measureText(s).width
  ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(360-w/2-24,y-n*.77,w+48,n*1.54,17);ctx.fill()
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(s,360,y+1)
 }
 return n=>{
  const t=n/data.fps,lines=data.lines,last=lines.at(-1),final=t>=last.end+.06
  let k=Math.max(0,lines.findLastIndex(l=>l.start-.088<=t)),line=lines[k]
  const shot=final?'wide':line.shot,focus=actors[shot],id=focus?focus.side:0
  const p=ease((t-line.start)/(line.end-line.start))
  const env=line.env[Math.floor((t-line.start)*48)]||0
  const speaking=t>=line.start&&t<line.end
  let burst=0
  for(let {o,time,i} of sheets){
   let u=clamp((t-time)/.48);o.visible=t>=time
   if(!o.visible)continue
   const a=Math.sin(Math.PI*u),f=1-(1-u)**2
   burst=Math.max(burst,a)
   o.position.set(.264*Math.sin(i*3.91)*f,.36+.026*i*f+a*(i<2?.484:.79),1.072+1.079*f)
   o.rotation.set(-.614*a,.454*Math.sin(4*i)*f,.244*a*Math.cos(i))
  }
  printer.rotation.z=.013*burst*Math.sin(t*84)
  for(let [key,o] of Object.entries(actors)){
   const active=line.who===key&&speaking,v=active?env:0,s=o.side
   o.body.rotation.set(.067*burst,.033*Math.cos(t*2.7),.018*Math.sin(t*3+s))
   o.head.rotation.set(.05+.262*burst+.058*v,(-s)*(final?.181:.334),.047*Math.sin(t*3.6+s)+s*(active?.133:-.044))
   for(let j of [0,1]){
    let dir=j?1:-1
    o.eyes[j].scale.y=((t+(s>0?.47:1.9))%3.03<.10)?.079:1+.104*burst
    o.pupils[j].position.set(-s*.044,-.061*burst,.048)
    o.brows[j].rotation.z=dir*(s<0?.29:-.272)
    o.brows[j].position.y=.355+.067*v
    o.arms[j].rotation.set(-.273-.19*v,0,dir*(.254+(active&&dir===s?1.32+.366*Math.sin(6*t):.39*burst)))
   }
   o.mouth.scale.set(.135+.041*v,.023+.119*v,.022)
  }
  const z=focus?5.644-.29*p:11.05-.26*p
  const x=id*.998,y=focus?(id<0?1.774:1.564):1.286
  camera.position.set(x*.716,y+(focus?.474:1.57),z)
  camera.lookAt(x,y,0)
  r.render(scene,camera)
  ctx.drawImage(r.domElement,0,0)
  ctx.save();ctx.scale(W/720,W/720)
  if(final && data.finalText)text(data.finalText,205,36,'#13313c','#ffe072')
  if(speaking){
    const words=line.text.trim().split(/\s+/),rows=[]
    ctx.font='900 43px Arial, sans-serif'
    let row=''
    for(const word of words){
     const next=row?row+' '+word:word
     if(ctx.measureText(next).width>573&&row){rows.push(row);row=word}else row=next
    }
    rows.push(row)
    if(rows.length>3||rows.some(l=>ctx.measureText(l).width>580))throw Error('Split long caption: '+line.text)
    rows.forEach((v,j)=>text(v,1065-69*(rows.length-1-j),43,line.who==='A'?'#ffcd79':'#9afae2','#102332'))
  }
  ctx.restore()
  return canvas.toDataURL('image/jpeg',.955).split(',')[1]
 }
}
