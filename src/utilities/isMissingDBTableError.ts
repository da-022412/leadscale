const hasMissingTableMessage = (value: unknown): boolean => {
  if (typeof value !== 'string') return false
  return /no such table/i.test(value)
}

export const isMissingDBTableError = (error: unknown): boolean => {
  if (!error) return false

  if (hasMissingTableMessage(error)) return true

  const visited = new Set<unknown>()
  let current: unknown = error

  while (current && typeof current === 'object' && !visited.has(current)) {
    visited.add(current)

    if (current instanceof Error && hasMissingTableMessage(current.message)) {
      return true
    }

    const withMessage = current as { message?: unknown }
    if (hasMissingTableMessage(withMessage.message)) {
      return true
    }

    const withCause = current as { cause?: unknown }
    if (!withCause.cause) break

    current = withCause.cause
  }

  return false
}
