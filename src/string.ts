import { escapeRegex } from './base'

/**
 * Do replaces on a string using a map (Record)
 *
 * @param str - The source string
 * @param map - Map of find/replace pairs
 * @param recursive - If true, repeats all replacements until the text stops changing. Throws if it does not settle.
 */
export function replaceByMap(str: string, map: Record<string, string>, recursive: boolean = false): string {
  return replaceByArray(str, Object.entries(map), recursive)
}

/**
 * @deprecated Use {@link replaceByMap} instead
 */
export const replaceMap = replaceByMap

/**
 * Do replaces on a string using an array of [find, replace] tuples
 *
 * `$` patterns such as `$1` expand only when `find` is a RegExp.
 *
 * @param str - The source string
 * @param replaces - Array of [find, replace] tuples
 * @param recursive - If true, repeats all replacements until the text stops changing. Throws if it does not settle.
 */
export function replaceByArray(str: string, replaces: ReadonlyArray<[string | RegExp, string]>, recursive: boolean = false): string {
  const steps = replaces.map(([find, replace]) => typeof find === 'string'
    // A replacer function keeps `$` sequences in the value literal.
    ? [new RegExp(escapeRegex(find), 'g'), () => replace] as const
    : [find, replace] as const)

  const doReplaces = () => {
    // The cast picks one `replace` overload; both replacement kinds are valid.
    for (const [find, replace] of steps)
      str = str.replace(find, replace as string)
  }

  doReplaces()

  if (recursive) {
    const maxLength = Math.max(1_000_000, str.length * 10)
    let previous: string
    let passes = 1
    do {
      // Doubling text exhausts memory long before the pass limit.
      if (passes++ > 1000 || str.length > maxLength)
        throw new Error('Recursive replacements never settle: a replacement may contain its own find')
      previous = str
      doReplaces()
    } while (str !== previous)
  }

  return str
}
