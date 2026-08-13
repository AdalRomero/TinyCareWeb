/**
 * cn — Utility para concatenar classNames condicionalmente.
 * Filtra valores falsy (undefined, null, false, '') y une con espacio.
 * Inspirado en clsx, sin dependencias externas.
 */
type ClassValue = string | undefined | null | false | 0;

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}
