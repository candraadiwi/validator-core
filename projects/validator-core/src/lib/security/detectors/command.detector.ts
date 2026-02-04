import { expertNormalize } from '../normalizer';

/** BASIC */
export const detectCommandInjection = (v: string) =>
  /(;|\|\||&&)\s*(rm|cat|curl|wget|bash|sh)/i.test(v);

/** EXPERT */
export function detectCommandExpert(input: string): boolean {
  const v = expertNormalize(input);
  return /(;|\|\||&&)\s*(rm|curl|wget|bash|sh|nc|python|perl|php)/i.test(v);
}
