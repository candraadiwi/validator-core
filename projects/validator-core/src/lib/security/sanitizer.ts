export function sanitizeText(value: string): string {
  if (!value) return value;

  return value
    .replace(/<script.*?>.*?<\/script>/gi, '')
    .replace(/<\/?[^>]+>/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim();
}

/** BASIC normalization (cheap, safe) */
export function basicNormalize(value: string): string {
  return value.normalize('NFKC');
}
