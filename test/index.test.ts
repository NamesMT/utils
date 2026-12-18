import { arrayFromIndexes, keyBy, removeItemsByIndexes } from '#src/array.js'
import { whileWithTimeout } from '#src/base.js'
import { object_Get, objectGet, objectSet } from '#src/object.js'
import { uniquePromise } from '#src/promise.js'
import { expect, it, vi } from 'vitest'

it('array/arrayFromIndexes', () => {
  const arr = ['a', 'b', 'c', 'd']
  expect(arrayFromIndexes(arr, [1, 3])).toEqual(['b', 'd'])
})

it('removes original indexes once, including during in-place edits', () => {
  const items = ['a', 'b', 'c', 'd']
  const indexes = [1, 2, 1, -1, 0.5, 99]
  expect(removeItemsByIndexes(items, indexes)).toEqual(['a', 'd'])
  expect(items).toHaveLength(4)
  expect(removeItemsByIndexes(items, indexes, false)).toBe(items)
  expect(items).toEqual(['a', 'd'])
})

it('keeps special keys as ordinary own properties', () => {
  const row = { name: '__proto__' }
  const result = keyBy([row], 'name')
  expect(Object.getPrototypeOf(result)).toBe(Object.prototype)
  expect(Object.hasOwn(result, row.name)).toBe(true)
  expect(result[row.name]).toBe(row)
})

it('never writes into inherited containers', () => {
  const base = { preferences: { color: 'blue' } }
  const target = Object.create(base)
  expect(() => objectSet(target, 'preferences.color', 'red', false)).toThrow()
  objectSet(target, 'preferences.color', 'red')
  expect(base.preferences.color).toBe('blue')
  expect(target.preferences.color).toBe('red')
  expect(objectGet(target, ['constructor'], true)).toEqual({})
  objectSet(target, '__proto__', 1)
  expect(Object.getPrototypeOf(target)).toBe(base)
  expect(Reflect.get(target, '__proto__')).toBe(1)
})

it('reads multi-digit indexes', () => {
  expect(object_Get({ rows: { 12: 'ok' } }, 'rows[12]')).toBe('ok')
})

it('shares only pending work, including keys inherited by ordinary objects', async () => {
  const first = uniquePromise('constructor', async () => 1)
  expect(uniquePromise('constructor', async () => 2)).toBe(first)
  await expect(first).resolves.toBe(1)
  await expect(uniquePromise('constructor', async () => 3)).resolves.toBe(3)
})

it('enforces the deadline even when every callback finishes synchronously', async () => {
  let calls = 0
  await expect(whileWithTimeout(() => calls < 3, () => { calls++ }, 0)).rejects.toThrow('timed out')
  expect(calls).toBe(0)
})

it('clears timers on success and does not restart after a late callback', async () => {
  vi.useFakeTimers()
  try {
    await whileWithTimeout(false, () => {}, 100)
    expect(vi.getTimerCount()).toBe(0)

    const pending = Promise.withResolvers<void>()
    const callback = vi.fn(() => pending.promise)
    const check = expect(whileWithTimeout(true, callback, 10)).rejects.toThrow('timed out')
    await vi.advanceTimersByTimeAsync(10)
    await check
    pending.resolve()
    await vi.advanceTimersByTimeAsync(20)
    expect(callback).toHaveBeenCalledTimes(1)
    expect(vi.getTimerCount()).toBe(0)
  }
  finally {
    vi.useRealTimers()
  }
})
