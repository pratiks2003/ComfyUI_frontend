/**
 * Returns true when `value` is a non-null object whose keys are strings,
 * allowing TypeScript to narrow it to `Record<string, unknown>`.
 */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
