import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('DSH runtime packages are peers supplied by the host, not private copies', () => {
  assert.equal(pkg.engines.dsh, '>=0.1.0-rc.6 <0.2.0-0 || >=0.3.0-rc.5 <0.4.0-0 || >=0.4.0-alpha.1 <0.4.1-0')
  assert.deepEqual(pkg.peerDependencies, {
    '@deepseek-ai/dsh-tools': '>=0.1.0-rc.6 <0.2.0-0 || >=0.3.0-rc.5 <0.4.0-0 || >=0.4.0-alpha.1 <0.4.1-0',
    '@deepseek-ai/schemastery': '^3.18.1',
  })
  const runtimeDeps = Object.keys(pkg.dependencies ?? {}).filter((name) => name.startsWith('@deepseek-ai/'))
  assert.deepEqual(runtimeDeps, [], 'runtime packages in dependencies resolve to stale 0.1 copies under DSH 0.4')
})
