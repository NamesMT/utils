import { objectGet } from '#src/object.js'
import { expect, it } from 'vitest'

it('returns undefined for paths that continue past a primitive or null', () => {
  for (const value of [0, '', false, null, undefined, 1, 'text'])
    expect(objectGet({ a: value }, 'a.b')).toBeUndefined()
  expect(objectGet({ a: 0 }, 'a')).toBe(0)
  expect(objectGet({ a: null }, 'a')).toBeNull()
})
