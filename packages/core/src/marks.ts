// Identifiers are data, never markup. Unknown legacy identifiers retain case and order.
export function markContainer(id: string): 'articulations' | 'ornaments' {
  return ['accent', 'strong-accent', 'staccato', 'tenuto', 'staccatissimo', 'detached-legato'].includes(id)
    ? 'articulations'
    : 'ornaments'
}
export function isMarkId(id: string): boolean {
  return /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(id) && !Object.hasOwn(Object.prototype, id)
}
export function assertMarkId(id: string): void {
  if (!isMarkId(id)) throw new TypeError('Invalid mark identifier')
}
