import { browserDownloadFile } from '#src/browser.js'
import { expect, it, vi } from 'vitest'

it('cleans up even if the page already removed the link', () => {
  vi.useFakeTimers()
  const revoke = vi.spyOn(URL, 'revokeObjectURL')
  const link = { style: {}, click: vi.fn(), remove: vi.fn(), parentNode: null }
  vi.stubGlobal('document', { createElement: () => link, body: { appendChild: vi.fn() } })
  try {
    browserDownloadFile(new File(['x'], 'x.txt'))
    expect(link.click).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(60_000)
    expect(revoke).toHaveBeenCalledTimes(1)
    expect(link.remove).toHaveBeenCalledTimes(1)
  }
  finally {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  }
})
