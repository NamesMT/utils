function setOwn(target: any, key: string, value: any) {
  if (target == null)
    throw new TypeError(`Cannot set properties of ${target} (setting '${key}')`)
  if (Object(target) !== target)
    throw new TypeError(`Cannot create property '${key}' on ${typeof target} '${String(target)}'`)

  // Assign where possible: reactive proxies only track `set`. Inherited keys are shadowed instead.
  if (Object.prototype.hasOwnProperty.call(target, key) || !(key in target))
    target[key] = value
  else
    Object.defineProperty(target, key, { value, enumerable: true, writable: true, configurable: true })
}

function writeTarget(target: any, keys: string[], create: boolean) {
  for (const key of keys) {
    const next = target != null && Object.prototype.hasOwnProperty.call(target, key) ? target[key] : undefined
    if (next == null && create) {
      const child = {}
      setOwn(target, key, child)
      target = child
    }
    else {
      target = next
    }
  }
  return target
}

/**
 * Simple no recursive object get by path with `create` option
 */
export function objectGet<R = any>(obj: any, path: string | string[], create?: boolean): R {
  if (Object(obj) !== obj)
    throw new Error('Invalid \'obj\'')

  if (!path?.length)
    return obj

  path = Array.isArray(path) ? path : path.split('.')

  if (create)
    return writeTarget(obj, path, true)

  return path.reduce((prev, curr) => prev?.[curr], obj)
}

/**
 * Simple no recursive object set by path with `create` option
 */
export function objectSet<I = any, R = I>(obj: I, path: string | string[], value: any, create = true): R {
  if (Object(obj) !== obj)
    throw new Error('Invalid \'obj\'')

  if (!path?.length)
    throw new Error('Invalid \'path\'')

  path = Array.isArray(path) ? path : path.split('.')

  const parent = writeTarget(obj, path.slice(0, -1), create)
  setOwn(parent, path[path.length - 1], value)

  return obj as any as R
}

/**
 * An alternate object get version that aligns with lodash
 * 
 * https://gist.github.com/andrewchilds/30a7fb18981d413260c7a36428ed13da?permalink_comment_id=4433741#gistcomment-4433741
 */
export function object_Get<T>(
  obj: unknown,
  query: string | Array<string | number>,
  defaultVal: (T | undefined) = undefined,
): (T | undefined) {
  const splitQuery = Array.isArray(query) ? query : query.replace(/(\[(\d+)\])/g, '.$2').replace(/^\./, '').split('.')

  if (!splitQuery.length || splitQuery[0] === undefined)
    return obj as T

  const key = splitQuery[0]

  if (
    typeof obj !== 'object'
    || obj === null
    || !(key in obj)
    || (obj as Record<string | number, unknown>)[key] === undefined
  ) {
    return defaultVal
  }

  return object_Get((obj as Record<string | number, unknown>)[key], splitQuery.slice(1), defaultVal)
}
