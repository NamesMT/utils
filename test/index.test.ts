import { arrayFromIndexes, keyBy, removeItemsByIndexes } from '#src/array.js'
import { whileWithTimeout } from '#src/base.js'
import { object_Get, objectGet, objectSet } from '#src/object.js'
import { uniquePromise, uniquify } from '#src/promise.js'
import { toHHMMSS } from '#src/time.js'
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

it('isolates concurrent calls by wrapper and receiver', async () => {
  const load = uniquify(async function load(this: { id: number }) {
    return this.id
  })
  const a = { id: 1, load }
  const b = { id: 2, load }
  const other = uniquify(async () => 3)
  expect(await Promise.all([a.load(), b.load(), other()])).toEqual([1, 2, 3])
})

it('shares pending calls and retries after rejection', async () => {
  const fn = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(42)
  const load = uniquify(fn)
  const results = await Promise.allSettled([load(), load()])
  expect(results.map(r => r.status)).toEqual(['rejected', 'rejected'])
  expect(fn).toHaveBeenCalledTimes(1)
  await expect(load()).resolves.toBe(42)
})

it('keeps sharing an outer call after a call nested inside it settles', async () => {
  const outer = Promise.withResolvers<void>()
  const fn = vi.fn(async function (this: { load: (id: number) => Promise<void> }, id: number) {
    if (id === 1) {
      void this.load(2)
      await outer.promise
    }
  })
  const tree = { load: uniquify(fn) }
  const first = tree.load(1)
  await new Promise(resolve => setTimeout(resolve))
  const second = tree.load(1)
  outer.resolve()
  await Promise.all([first, second])
  expect(fn.mock.calls).toEqual([[1], [2]])
})

it('formats signed durations with one sign and rounds before splitting', () => {
  expect(toHHMMSS(-3661)).toBe('-01:01:01')
  expect(toHHMMSS(-59.5)).toBe('-00:01:00')
  expect(toHHMMSS(-0.1)).toBe('00:00:00')
  expect(toHHMMSS(3599.9)).toBe('01:00:00')
  expect(toHHMMSS(Infinity)).toBe('N/A')
  expect(toHHMMSS(Number.NaN)).toBe('N/A')
})
