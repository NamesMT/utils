import { whileWithTimeout } from '#src/base.js'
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
