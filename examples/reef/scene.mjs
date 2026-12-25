// Night Light. A wordless cartoon drawn directly to Canvas, in 720 × 1280 units.
export function start(data) {
  const canvas = document.createElement('canvas')
  canvas.width = data.width
  canvas.height = data.width * 16 / 9
  const c = canvas.getContext('2d')
  const {sin, cos, PI} = Math
  const ink = '#091738', cream = '#fff6db'
  const {angler, puffer, glow} = data.colors
  function oval(x,y,rx,ry,color,angle=0) {
    c.fillStyle=color
    c.beginPath()
    c.ellipse(x,y,rx,ry,angle,0,2*PI)
    c.fill()
  }
  function line(color,width,...points) {
    c.strokeStyle=color
    c.lineWidth=width
    c.lineCap='round'
    c.beginPath()
    c.moveTo(...points[0])
    for (const point of points.slice(1)) {
      if (point.length===4) c.quadraticCurveTo(...point)
      else c.lineTo(...point)
    }
    c.stroke()
  }
  function halo(x,y,r,color) {
    const light=c.createRadialGradient(x,y,0,x,y,r)
    light.addColorStop(0,color+'c0')
    light.addColorStop(.38,color+'54')
    light.addColorStop(1,color+'00')
    oval(x,y,r,r,light)
  }
  function eye(x,y,r,dx,dy,blink) {
    if (blink) return line(ink,6,[x-r*.7,y],[x,y+12,x+r*.7,y])
    oval(x,y,r,r*1.14,ink)
    oval(x,y,r-4,r*1.14-4,cream)
    oval(x+dx*r,y+dy*r,r*.55,r*.64,ink)
    oval(x+dx*r-r*.18,y+dy*r-r*.24,r*.15,r*.15,'white')
  }
  function ease(t) {
    const u=Math.min(1,Math.max(0,t))
    return u*u*(3-2*u)
  }
  const sea=c.createLinearGradient(0,0,0,1280)
  sea.addColorStop(0,'#1f939e')
  sea.addColorStop(.4,'#114871')
  sea.addColorStop(1,'#0c133f')
  function kelp(x,y,h,color,drift) {
    const at = v=>x+drift*v+sin(5*v)*h*.07
    for (let j=0;j<12;j++) {
      const v=j/12, a=j%2 ? 1 : -1
      line(color,9,[at(v),y-v*h],[at(v+1/12),y-(v+1/12)*h])
      oval(at(v)+a*h*.05,y-v*h-h*.05,h*.038,h*.103,color,a*.73)
    }
    oval(at(1),y-h,h*.03,h*.09,color,drift/h)
  }
  function bubble(x,y,r) {
    c.lineWidth=2
    c.strokeStyle='#b4fdff96'
    c.beginPath()
    c.arc(x,y,r,0,PI*2)
    c.stroke()
    oval(x-r*.36,y-r*.55,r*.22,r*.1,cream,-.55)
  }
  function fins(x,y,s,t,color) {
    for (const sign of [-1,1]) {
      oval(x,y+sign*21*s,42*s,20*s,color,sign*.55+sin(t*12)*.28)
    }
  }
  return frame => {
    const t=frame/data.fps
    const light=ease((t-1.25)/.07)-ease((t-3.35)/.07)
    const surprise=ease((t-1.71)/.35)-ease((t-3.76)/.83)
    const lit=ease((t-5.32)/.22)
    const bounce=Math.max(0,t-2.06)
    const puff=surprise*(1+.1*sin(bounce*20)*Math.exp(-bounce*4))+.46*lit
    const zoom=1+.09*ease((t-.3)/1.31)-.09*ease((t-1.7)/.24)+.05*lit
    c.setTransform(canvas.width/720,0,0,canvas.width/720,0,0)
    c.translate(360,640)
    c.scale(zoom,zoom)
    c.translate(-360,-640)
    c.fillStyle=sea
    c.fillRect(-10,-10,740,1300)
    for (let i=0;i<6;i++) {
      const x=-70+i*193+22*sin(t+i)
      line('#80efdb10',45+i%3*25,[x,-60],[x-300,790])
    }
    for (let i=0;i<120;i++) {
      oval((i*439)%740+12*sin(i+t),1300-((i*193+t*19)%1320),i%3+1,i%3+1,'#9bfbfa60')
    }
    for (let i=0;i<12;i++) {
      kelp(i*68,1330,330+105*cos(i*3),'#103863',29*sin(t+i))
    }
    const ax=218-356*(1-ease(t/1.1))-13*surprise+11*sin(t*2)
    const ay=490+19*sin(t*2.9)-46*surprise+63*lit
    const bx=468+18*cos(t*2.6)-32*surprise
    const by=792+20*sin(t*3.1)+65*surprise
    const lx=ax+213+19*sin(t*3), ly=ay-46+14*cos(t*4)
    for (let i=0;i<9;i++) bubble(60+i*75+21*sin(t+i),1370-((i*369+t*67)%1450),3+i%4*3)
    c.fillStyle='rgba(4,8,39,'+(.53-.41*light-.33*lit)+')'
    c.fillRect(0,0,720,1280)
    // The light follows the tip of the curved lure.
    line('#268fab',9,[ax,ay-70],[ax+80,ay-288,lx,ly])
    if (light) halo(lx,ly,405*light,glow)
    oval(lx,ly,28,30,light ? glow : '#568699')
    oval(lx-9,ly-10,8,7,'#ffffffaa')
    if (light) oval(lx,ly,16,16,'white')
    c.save()
    c.translate(ax,ay)
    c.rotate(.12+.1*sin(t*2)-surprise*.26)
    fins(-126,0,1.1,t,'#38a8bf')
    oval(-38,-81,59,27,'#4982b6',.3)
    oval(0,0,125,98,angler)
    oval(13,46,99,51,'#abf7dc')
    for(let i=0;i<7;i++) oval(-82+i*13,-31-29*sin(i*.5),5+i%3,6,'#217e9d')
    oval(-64,23,41,20,'#237ab0',-.57+.25*sin(8*t))
    oval(40,18,21,11,'#ff8480')
    eye(43,-24,36,.2,.24,t>.98&&t<1.09||t>4.8&&t<4.96)
    if (surprise>.4) oval(96,19,10,14,ink)
    else line(ink,5,[77,16],[85,30+lit*8,105,14])
    c.restore()
    // The puffer's fins and spines stay attached throughout the inflation.
    if (lit) halo(bx,by,410*lit,'#ffc554')
    c.save()
    c.translate(bx,by)
    c.rotate(.09*sin(4*t)+.18*surprise)
    const r=103+115*puff
    fins(r+19,2,.9,t,'#ff6f60')
    for (let i=0;i<23;i++) {
      c.rotate(2*PI/23)
      c.fillStyle='#ff7050'
      c.beginPath()
      c.moveTo(-14,-r+6)
      c.lineTo(2,-r-9-24*puff)
      c.lineTo(15,-r+6)
      c.fill()
    }
    oval(0,0,r,r,lit ? '#ffbf52' : puffer)
    oval(-.07*r,.39*r,.78*r,.57*r,lit ? glow : '#ffdc91')
    for(let i=0;i<8;i++) oval(r*(.04+i*.09),r*(-.67+.06*i+.12*sin(4*i)),r*.045,r*.05,'#e9674a')
    oval(.59*r,.14*r,.31*r,.16*r,'#f66047',.55+.28*sin(12*t))
    oval(-r*.08,r*.13,r*.15,r*.08,'#f4756c')
    eye(-r*.28,-r*.24,29+puff*18,-.22,-.24,t<1.5||t>3.41&&t<4.3)
    if (lit) line(ink,6,[-r*.67,3],[-r*.59,24,-r*.47,5])
    else oval(-r*.64,3,10+6*surprise,7+14*surprise,ink)
    c.restore()
    for (let i=0;i<13;i++) {
      const age=t-(i<8?3.75:6.64)-(i%8)*.076
      if (age>0&&age<1.55) bubble(bx-r*.64-12-80*age+14*sin(i+5*age),by-5-age*373,4+i%5*3)
    }
    for(const side of [-1,1]){
      const x=360+side*345
      kelp(x,1316,476, '#195782',30*sin(t+side))
      kelp(x-side*67,1320,298,'#2b8e9c',44*cos(t+side))
      for(let j=0;j<7;j++){
        const a=x-side*j*16
        line(j%2?'#b53968':'#ff716c',20,[a,1270],[a-side*75,1180,a+17*sin(t+j),1080+82*sin(j*2.3)])
      }
    }
    for(let j=0;j<11;j++) oval(j*81,1295-53*cos(j*1.9),103,91,j%2?'#071739':'#11214a')
    return canvas.toDataURL('image/jpeg',.955).split(',')[1]
  }
}
