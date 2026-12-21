import {readFileSync as read} from 'node:fs'
import assert from 'node:assert/strict'
const file = path => read(new URL(path,import.meta.url),'utf8')
const m = JSON.parse(file('design-system.json'))
assert.equal(m.version, JSON.parse(file('package.json')).version)
const css = file(m.stylesheet)
assert.deepEqual(m.tokens,Object.fromEntries([...css.matchAll(/(--[\w-]+):([^;]+);/g)].map(x=>x.slice(1))))
for (const name of Object.keys(m.components)) assert(css.includes(m.scope+' .'+name),name)
for (const state of m.states) assert(css.includes(state),state)
for (const path of [m.example,m.guide]) {
  const page=file(path)
  assert(page.includes(m.stylesheet))
  for(const [,js] of page.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(js)
}
assert(file(m.instructions).includes('design-system.json'))
console.log('Modul '+m.version+' OK')
