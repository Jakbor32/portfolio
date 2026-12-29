import assert from 'node:assert/strict'
import { test } from 'node:test'
import { trace, WIRES } from '../src/lib/wires.ts'

/** How many numbers a command of a path takes. */
const TAKES = { M: 2, H: 1, V: 1, L: 2, Q: 4, C: 6, A: 7 }

for (const [name, path] of Object.entries(WIRES))
  test(`${name} is one line that can be tied to the next one`, () => {
    assert.match(path, /^M0 100[^M]+$/, 'the pen is lifted')
    for (const [all, command, rest] of path.matchAll(/([a-z])([^a-z]*)/gi))
      assert.equal(rest.split(' ').length, TAKES[command], all)

    const points = trace(path)
    const [x, y] = points.at(-1)
    assert.ok(Math.hypot(x - 100, y - 100) < 0.1, `it ends at ${x} ${y}`)
    points.forEach(([x, y], i) => {
      assert.ok(x >= 0 && x <= 100 && y >= 10 && y <= 105, `${x} ${y}`)
      const [fromX, fromY] = points[Math.max(0, i - 1)]
      assert.ok(Math.hypot(x - fromX, y - fromY) < 3, `a jump to ${x} ${y}`)
    })
  })
