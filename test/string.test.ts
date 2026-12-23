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

it('repeats all replacements until the text settles when recursive', () => {
  expect(replaceByMap('aaaaaaaa', { aa: 'a' })).toBe('aaaa')
  expect(replaceByMap('aaaaaaaa', { aa: 'a' }, true)).toBe('a')
  // The later key produces the earlier one, so one pass is not enough.
  expect(replaceByMap('{b}', { '{a}': '1', '{b}': '{a}' }, true)).toBe('1')
  expect(replaceByArray('1234567890123', [[/(\d)(\d{3})(?!\d)/, '$1,$2']], true)).toBe('1,234,567,890,123')
})

it('throws instead of hanging when recursive replacements never settle', () => {
  expect(() => replaceByMap('a', { a: 'aa' }, true)).toThrow('never settle')
  expect(() => replaceByMap('a', { a: 'ab' }, true)).toThrow('never settle')
  expect(() => replaceByArray('ab', [[/^(.)(.)$/, '$2$1']], true)).toThrow('never settle')
})

it('still calls an untyped replacer function', () => {
  expect(replaceByArray('a-b', [['-', (() => '+') as any]])).toBe('a+b')
})
