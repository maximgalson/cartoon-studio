import {spawnSync} from 'node:child_process'

// Use the same interpreter for version detection and rendering.
const candidates = process.platform === 'win32'
  ? [['py', '-3'], ['python'], ['python3']]
  : [['python3'], ['python']]
for (const [command, ...args] of candidates) {
  const probe = spawnSync(command, [...args, '-c', 'import sys; sys.exit(sys.version_info < (3,10))'])
  if (probe.status !== 0) continue
  const result = spawnSync(command, [...args, 'studio.py', ...process.argv.slice(2)], {stdio:'inherit'})
  if (result.error) console.error(result.error.message)
  process.exit(result.status ?? 1)
}
console.error('Install Python 3.10+ and reopen the terminal. See TROUBLESHOOTING.md.')
process.exit(1)
