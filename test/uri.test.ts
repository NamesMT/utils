import { asyncToBlob, dataURIToBlob, isValidUrl } from '#src/uri.js'
import { expect, it, vi } from 'vitest'

it('rejects the pending promise when a canvas encoder later returns null', async () => {
  const toBlob = vi.fn<HTMLCanvasElement['toBlob']>()
  const pending = asyncToBlob({ toBlob } as unknown as HTMLCanvasElement, 'image/webp', 0.7)
  const [complete, type, quality] = toBlob.mock.calls[0]
  expect([type, quality]).toEqual(['image/webp', 0.7])
  const result = pending.catch(error => error)
  complete(null)
  expect(await result).toEqual(new Error('Failed to convert canvas to blob'))
})

it('returns the exact blob from the encoder', async () => {
  const blob = new Blob(['image'])
  const canvas = { toBlob: (complete: BlobCallback) => complete(blob) } as HTMLCanvasElement
  expect(await asyncToBlob(canvas)).toBe(blob)
})

it('keeps commas, reserved characters, plus signs and Unicode in a data URL', async () => {
  const blob = dataURIToBlob('data:text/plain;charset=utf-8,Hà,%E2%9C%93%2C%2F+%3F')
  expect(blob.type).toBe('text/plain')
  expect(await blob.text()).toBe('Hà,✓,/+?')
})

it('decodes percent-encoded octets without interpreting them as UTF-8', async () => {
  const blob = dataURIToBlob('data:application/octet-stream,%00%FF%80')
  expect([...new Uint8Array(await blob.arrayBuffer())]).toEqual([0, 255, 128])
})

it('decodes mixed-case base64 markers and escaped padding', async () => {
  expect(await dataURIToBlob('data:text/plain;BASE64,SGk%3D').text()).toBe('Hi')
})

it('rejects non-data URLs and missing delimiters', () => {
  expect(() => dataURIToBlob('https://example.com/a,b')).toThrow(TypeError)
  expect(() => dataURIToBlob('data:text/plain')).toThrow(TypeError)
})

it('rejects long invalid hosts without exponential backtracking', () => {
  const started = performance.now()
  expect(isValidUrl(`${'a'.repeat(26)}!`)).toBe(false)
  expect(performance.now() - started).toBeLessThan(500)
  expect(isValidUrl(`${'a'.repeat(10_000)}!`)).toBe(false)
})

it('accepts the same hosts as before', () => {
  for (const url of ['a.com', 'https://a-b--c.example.co/x?y=1#z', 'http://127.0.0.1:80/'])
    expect(isValidUrl(url)).toBe(true)
  for (const url of ['-a.com', 'a-.com', 'a', 'a..com'])
    expect(isValidUrl(url)).toBe(false)
})
