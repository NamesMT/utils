export const toUnix = (dateMs: number) => Math.floor(dateMs / 1000)

export const unix = () => toUnix(Date.now())

/**
 * Simple function to convert seconds into HH:MM:SS
 */
export function toHHMMSS(seconds: number) {
  if (!Number.isFinite(seconds))
    return 'N/A'

  const s = Math.round(Math.abs(seconds))
  const sign = seconds < 0 && s > 0 ? '-' : ''
  const HH = Math.trunc(s / 3600).toString().padStart(2, '0')
  const MM = (Math.trunc(s / 60) % 60).toString().padStart(2, '0')
  const SS = (s % 60).toString().padStart(2, '0')

  return `${sign}${HH}:${MM}:${SS}`
}
