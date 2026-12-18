import type { Extends } from './types'

/**
 * Returns a new array with elements at the given indexes of the source array
 */
export function arrayFromIndexes<T>(arr: T[], idxs: number[]): T[] {
  return idxs.map(idx => arr[idx])
}

/**
 * Remove items from array by indexes
 *
 * @param array - The source array
 * @param indexes - Indexes of the items to remove
 * @param clone - If false, will modify the original array
 */
export function removeItemsByIndexes<T>(array: T[], indexes: number[], clone: boolean = true): T[] {
  const removed = new Set(indexes)
  const result = clone ? [] : array
  let write = 0
  for (let i = 0; i < array.length; i++) {
    if (!removed.has(i))
      result[write++] = array[i]
  }
  result.length = write
  return result
}

type KeyedByInternal<T, S extends PropertyKey> = S extends keyof T ? {
  [K in T[S] as Extends<K, PropertyKey>]: Extends<T, Record<S, K>>
} : never

export type KeyedBy<A, S extends PropertyKey> = A extends ReadonlyArray<infer T>
  ? KeyedByInternal<T, S>
  : never

/**
 * Transform an array into an object, keyed by the iteratee
 */
export function keyBy<A extends ReadonlyArray<Record<PropertyKey, any>>, B extends keyof A[number], I extends B | ((v: A[number]) => PropertyKey)>(array: A, iteratee: I): I extends B ? KeyedBy<A, I> : { [key: PropertyKey]: A[number] } {
  const acc: any = {}
  for (let i = 0; i < array.length; ++i) {
    const item = array[i]
    const key = typeof iteratee === 'function' ? iteratee(item) : item[iteratee as B]
    if (key === '__proto__')
      Object.defineProperty(acc, key, { value: item, enumerable: true, writable: true, configurable: true })
    else
      acc[key] = item
  }

  return acc
}
