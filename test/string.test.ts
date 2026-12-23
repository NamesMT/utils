import { replaceByArray, replaceByMap } from '#src/string.js'
import { expect, it } from 'vitest'

it('inserts dollar sequences from string finds literally', () => {
  const value = 'pa$$w0rd $& $` $\' $1'
  expect(replaceByMap('x={k}!', { '{k}': value })).toBe(`x=${value}!`)
  expect(replaceByArray('x={k}!', [['{k}', value]])).toBe(`x=${value}!`)
})

it('still expands dollar patterns for RegExp finds', () => {
  expect(replaceByArray('john doe', [[/(\w+) (\w+)/, '$2 $1']])).toBe('doe john')
})

it('replaces words that are also Object.prototype members', () => {
  expect(replaceByMap('a constructor b', { constructor: 'X' })).toBe('a X b')
  expect(replaceByArray('a __proto__ b', [['__proto__', 'X']])).toBe('a X b')
})
