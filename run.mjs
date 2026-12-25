import {spawnSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {delimiter, isAbsolute, join} from 'node:path'

// A system Python can precede a newer interpreter in PATH.
const windows = process.platform === 'win32'
const candidates = windows ? [['py', '-3']] : []
const directories = (process.env.PATH ?? '').split(delimiter).filter(isAbsolute)
for (const name of windows ? ['python.exe', 'python3.exe'] : ['python3', 'python']) {
  for (const dir of new Set(directories)) {
    const file = join(dir, name)
    if (existsSync(file)) candidates.push([file])
  }
}
for (const [command, ...args] of candidates) {
  const probe = spawnSync(command, [...args, '-c', 'import sys; sys.exit(sys.version_info < (3,10))'])
  if (probe.status !== 0) continue
  const result = spawnSync(command, [...args, 'studio.py', ...process.argv.slice(2)], {stdio:'inherit'})
  if (result.error) console.error(result.error.message)
  process.exit(result.status ?? 1)
}
console.error('Install Python 3.10+ and reopen the terminal. See TROUBLESHOOTING.md.')
process.exit(1)
