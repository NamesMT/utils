export function asyncToBlob(canvasEl: HTMLCanvasElement, type?: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => canvasEl.toBlob((blob) => {
    if (!blob)
      return reject(new Error('Failed to convert canvas to blob'))

    resolve(blob)
  }, type, quality))
}
export function blobToDataURI(blob: Blob) {
  return URL.createObjectURL(blob)
}
export function dataURIToBlob(dataURI: string) {
  const comma = dataURI.indexOf(',')
  if (!/^data:/i.test(dataURI) || comma < 0)
    throw new TypeError('Expected a data URL with a comma separator')

  const metadata = dataURI.slice(5, comma)
  const type = metadata.split(';', 1)[0]
  const payload = dataURI.slice(comma + 1)
  if (/;base64$/i.test(metadata)) {
    const binary = atob(payload.includes('%') ? decodeURIComponent(payload) : payload)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++)
      bytes[i] = binary.charCodeAt(i)
    return new Blob([bytes], { type })
  }

  // Encode literal Unicode first. Escaped bytes may not form valid UTF-8.
  const bytes = new TextEncoder().encode(payload)
  let write = 0
  for (let read = 0; read < bytes.length; read++) {
    if (bytes[read] === 0x25) {
      const hex = String.fromCharCode(bytes[read + 1], bytes[read + 2])
      if (!/^[a-f\d]{2}$/i.test(hex))
        throw new URIError('Invalid percent escape in data URL')
      bytes[write++] = Number.parseInt(hex, 16)
      read += 2
    }
    else {
      bytes[write++] = bytes[read]
    }
  }
  return new Blob([bytes.subarray(0, write)], { type })
}

export function isValidUrl(urlString: string) {
  const urlPattern = new RegExp('^(?:https?:\\/\\/)?' // validate protocol
    // eslint-disable-next-line regexp/no-super-linear-backtracking
    + '(?:(?:[a-z\\d](?:[a-z\\d-]*[a-z\\d])*\\.)+[a-z]{2,}|(?:\\d{1,3}\\.){3}\\d{1,3})' // validate domain name OR ip (v4) address
    + '(?::\\d+)?(?:\\/[-\\w%.~+]*)*' // validate port and path
    + '(?:\\?[;&\\w%.~+=-]*)?' // validate query string
    + '(?:#[-\\w]*)?$', 'i') // validate fragment locator
  return !!urlPattern.test(urlString)
}
