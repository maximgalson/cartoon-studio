import {chromium} from 'playwright'
import fs from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
const d=process.argv[2]
const data=JSON.parse(fs.readFileSync(d+'/timeline.json'))
let browser
const launch={headless:true,args:['--enable-unsafe-swiftshader']}
try {browser=await chromium.launch({...launch,channel:'chrome'})}
catch {browser=await chromium.launch(launch)}
let enc
try{
 const page=await browser.newPage()
 const files=new Map([['/scene.mjs',process.argv[3] || 'scene.mjs'],['/three.module.min.js','node_modules/three/build/three.module.min.js'],['/three.core.min.js','node_modules/three/build/three.core.min.js']])
 await page.route('**/*',r=>{
  const url=new URL(r.request().url())
  if(url.origin!=='http://studio.test')return r.abort()
  if(url.pathname==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8">'})
  const file=files.get(url.pathname)
  return file?r.fulfill({contentType:'text/javascript',body:fs.readFileSync(file)}):r.abort()
 })
 await page.goto('http://studio.test/')
 await page.evaluate(async data=>window.draw=(await import('./scene.mjs')).start(data),data)
 enc=spawn('ffmpeg',['-v','error','-n','-f','image2pipe','-framerate',String(data.fps),'-i','pipe:0','-i',d+'/mix.wav','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',d+'/film.mp4'],{stdio:['pipe','ignore','inherit']})
 const done=once(enc,'exit')
 for(let n=0;n<data.frames;n++){
  const bytes=Buffer.from(await page.evaluate(n=>window.draw(n),n),'base64')
  if(!enc.stdin.write(bytes)) await once(enc.stdin,'drain')
 }
 enc.stdin.end()
 if((await done)[0]!==0) throw Error('ffmpeg failed')
}finally{if(enc&&enc.exitCode===null) enc.kill();await browser.close()}
