import { DetailedError, escapeRegex, whileWithTimeout } from '#src/base.js'
import { expect, it, vi } from 'vitest'

it('waits past the longest native timer delay', async () => {
  vi.useFakeTimers()
  try {
    const maxDelay = 2 ** 31 - 1
    const settled = vi.fn()
    void whileWithTimeout(true, () => new Promise(() => {}), Infinity).then(settled, settled)
    const check = expect(whileWithTimeout(true, () => new Promise(() => {}), maxDelay + 1000)).rejects.toThrow('timed out').then(settled)
    await vi.advanceTimersByTimeAsync(maxDelay + 999)
    expect(settled).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    await check
    expect(settled).toHaveBeenCalledTimes(1)
  }
  finally {
    vi.useRealTimers()
  }
})

it('runs to completion with an infinite timeout', async () => {
  let calls = 0
  await whileWithTimeout(() => calls < 3, async () => {
    calls++
    await new Promise(resolve => setTimeout(resolve, 5))
  }, Infinity)
  expect(calls).toBe(3)
})

it('keeps the cause of a DetailedError without serializing it', () => {
  const cause = new Error('secret')
  const error = new DetailedError('failed', { code: 'X', cause })
  expect(error.cause).toBe(cause)
  expect(JSON.stringify(error)).not.toContain('cause')
  expect(Object.keys(error)).not.toContain('cause')
  expect('cause' in new DetailedError('failed', { code: 'X' })).toBe(false)
})

it('escapes text for every RegExp mode, inside and outside a class', () => {
  const text = 'a-b/c^$*+?.()|[]{}\\'
  for (const flags of ['', 'u', 'v']) {
    expect(new RegExp(`^${escapeRegex(text)}$`, flags).test(text)).toBe(true)
    expect(new RegExp(`^[a${escapeRegex('-')}z]$`, flags).test('m')).toBe(false)
  }
})
