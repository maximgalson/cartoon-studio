import {cpSync, existsSync, mkdirSync} from 'node:fs'
import {join} from 'node:path'

const [name, template = 'printer'] = process.argv.slice(2)
const sources = new Map([['printer', '.'], ['printer-en', 'examples/printer-en'], ['reef', 'examples/reef']])
if (!/^[a-z0-9][a-z0-9_-]{0,63}$/i.test(name ?? '') || !sources.has(template)) {
  console.error('Usage: npm run new -- my-story [printer|printer-en|reef]')
  process.exit(1)
}
const source = sources.get(template)
const dir = join('projects', name)
mkdirSync('projects', {recursive:true})
if (existsSync(dir)) {
  console.error('Project already exists. Choose a new name.')
  process.exit(1)
}
mkdirSync(dir)
for (const file of ['episode.json', 'demo-voices', 'scene.mjs', 'effects']) {
  const from = join(source, file)
  if (existsSync(from)) cpSync(from, join(dir,file), {recursive:true})
}
// The English script uses the same printer stage as the Russian example.
if (template === 'printer-en') {
  for (const file of ['scene.mjs', 'effects']) cpSync(file, join(dir,file), {recursive:true})
}
console.log('Created ' + dir + '\n' + 'npm run preview -- --project projects/' + name)
