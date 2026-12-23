import { objectGet, objectSet } from '#src/object.js'
import { expect, it, vi } from 'vitest'

it('returns undefined for paths that continue past a primitive or null', () => {
  for (const value of [0, '', false, null, undefined, 1, 'text'])
    expect(objectGet({ a: value }, 'a.b')).toBeUndefined()
  expect(objectGet({ a: 0 }, 'a')).toBe(0)
  expect(objectGet({ a: null }, 'a')).toBeNull()
})

it('names the blocked key when a path crosses a primitive', () => {
  // spreadsheet-i18n matches the string form of this message.
  expect(() => objectSet({ menu: 'Menu' }, 'menu.file', 'File')).toThrow(new TypeError('Cannot create property \'file\' on string \'Menu\''))
  expect(() => objectSet({ a: 0 }, 'a.b.c', 1)).toThrow(new TypeError('Cannot create property \'b\' on number \'0\''))
  expect(() => objectGet({ a: true }, 'a.b', true)).toThrow(new TypeError('Cannot create property \'b\' on boolean \'true\''))
  expect(() => objectSet({ a: 'x' }, 'a.__proto__', 1)).toThrow(TypeError)
})

it('names the missing parent when creation is disabled', () => {
  const target = {}
  expect(() => objectSet(target, 'a.b', 1, false)).toThrow(new TypeError('Cannot set properties of undefined (setting \'b\')'))
  expect(() => objectSet(target, 'a.b.c', 1, false)).toThrow(new TypeError('Cannot set properties of undefined (setting \'c\')'))
  expect(target).toEqual({})
})

it('adds keys by assignment so reactive proxies see them', () => {
  const set = vi.fn(Reflect.set)
  const target = new Proxy<Record<string, any>>({}, { set })
  objectSet(target, 'a.b', 1)
  expect(target).toEqual({ a: { b: 1 } })
  expect(set.mock.calls.map(call => call[1])).toEqual(['a'])
})
