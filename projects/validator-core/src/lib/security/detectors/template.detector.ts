import { expertNormalize } from '../normalizer';

/** BASIC */
export const detectTemplateInjection = (v: string) =>
  /\{\{.*?\}\}|\$\{.*?\}/.test(v);

/** EXPERT */
export function detectTemplateExpert(input: string): boolean {
  const v = expertNormalize(input);

  return (
    /\{\{.*?\}\}/.test(v) ||
    /\$\{.*?\}/.test(v) ||
    /\{%.*?%\}/.test(v)
  );
}
