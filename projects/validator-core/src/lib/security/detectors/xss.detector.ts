import { expertNormalize } from '../normalizer';

/** BASIC */
export const detectXSS = (v: string) =>
  /<script|onerror|onload|javascript:/i.test(v);

/** EXPERT */
export function detectXSSExpert(input: string): boolean {
  const value = expertNormalize(input);

  const doc = document.implementation.createHTMLDocument('');
  doc.body.innerHTML = value;

  if (doc.querySelector('script, iframe, object, embed')) return true;

  for (const el of Array.from(doc.querySelectorAll('*'))) {
    for (const attr of Array.from(el.attributes)) {
      if (attr.name.startsWith('on')) return true;
      if (attr.value.startsWith('javascript:')) return true;
    }
  }

  return false;
}
