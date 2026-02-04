/** EXPERT normalization (decode + deobfuscate) */
export function expertNormalize(input: string): string {
  if (!input) return input;

  let value = input.normalize('NFKC');

  value = value.replace(/%([0-9A-F]{2})/gi, (_, h) =>
    String.fromCharCode(parseInt(h, 16))
  );

  value = value.replace(/\\u([0-9a-f]{4})/gi, (_, h) =>
    String.fromCharCode(parseInt(h, 16))
  );

  return value;
}
