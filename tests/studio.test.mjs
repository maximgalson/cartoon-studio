import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {writeFileSync, mkdtempSync, readFileSync, readdirSync, cpSync, rmSync, existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const read = file => readFileSync(file, 'utf8')
const json = file => JSON.parse(read(file))

for (const project of ['.', 'examples/printer-en', 'examples/reef']) {
  test('Scene data and recordings: '+project, () => {
    const script = json(join(project,'episode.json'))
    if (script.stage === 'custom') {
      assert.ok(existsSync(join(project,'scene.mjs')))
      for (const cue of script.cues) {
        assert.ok(cue.time >= 0 && cue.time < script.duration)
        assert.ok(existsSync(join(project,'effects',cue.sound+'.wav')))
      }
      return
    }
    const audio = join(project,'demo-voices')
    assert.deepEqual(script.lines.map(l=>[l.who,l.text]),json(join(audio,'lines.json')))
    script.lines.forEach((line,i)=>{
      assert.ok(line.text.length<=51)
      assert.ok(existsSync(join(audio,String(i+1).padStart(2,'0')+'.wav')))
    })
  })
}

test('Copy each template, protect existing work and reject paths', t => {
  const cwd = mkdtempSync(join(tmpdir(),'cartoon-test-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  for (const item of ['episode.json','scene.mjs','demo-voices','effects','examples']) {
    cpSync(item,join(cwd,item),{recursive:true,filter:path=>!path.split(/[\\/]/).includes('out')})
  }
  const create = (...args) => spawnSync(process.execPath,[join(process.cwd(),'new.mjs'),...args],{cwd})
  for (const template of ['printer','printer-en','reef']) {
    const dir=join(cwd,'projects',template)
    assert.equal(create(template,template).status,0)
    assert.ok(existsSync(join(dir,'scene.mjs')))
    assert.ok(existsSync(join(dir,'effects')))
    const original=read(join(dir,'episode.json'))
    assert.notEqual(create(template,template).status,0)
    assert.equal(read(join(dir,'episode.json')),original)
    assert.ok(!existsSync(join(dir,'out')))
  }
  for(const name of ['../oops','a/b','.', '']) assert.notEqual(create(name).status,0)
  assert.notEqual(create('unused','unknown').status,0)
})

test('All local documentation links and section anchors resolve', () => {
  for (const file of readdirSync('.').filter(s=>s.endsWith('.md'))) {
    for (const [,url] of read(file).matchAll(/(?:\]\(|src=")([^)"]+)(?:\)|")/g)) {
      if (url.startsWith('https://')) continue
      const [path,anchor]=url.split('#')
      assert.ok(existsSync(path||file),url)
      if (anchor) {
        const ids=[...read(path||file).matchAll(/^#+ (.+)$/gm)].map(m=>m[1].toLowerCase().replaceAll(' ','-'))
        assert.ok(ids.includes(anchor),url)
      }
    }
  }
})

test('Launcher skips an older Python earlier in PATH', {skip: process.platform === 'win32'}, t => {
  const cwd = mkdtempSync(join(tmpdir(),'cartoon-python-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  writeFileSync(join(cwd,'python3'),'#!/bin/sh\nexit 1\n',{mode:0o755})
  const result = spawnSync(process.execPath,['run.mjs','--help'],{
    env:{...process.env,PATH:cwd+':'+process.env.PATH},encoding:'utf8'
  })
  assert.equal(result.status,0,result.stderr)
  assert.match(result.stdout,/--project/)
})
