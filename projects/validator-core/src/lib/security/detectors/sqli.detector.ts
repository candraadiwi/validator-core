import { expertNormalize } from '../normalizer';

/** BASIC */
export const detectSQLi = (v: string) =>
  /('|--|;|\bor\b|\band\b).*(=|>|<)/i.test(v);

/** EXPERT */
export function detectSQLiExpert(input: string): boolean {
  const v = expertNormalize(input).toLowerCase();

  const keywords = [
    'select','union','insert','update',
    'delete','drop','alter','truncate'
  ];
  const operators = ['--',';','/*','*/','@@'];

  const kwHit = keywords.some(k => v.includes(k));
  const opHit = operators.some(o => v.includes(o));
  const logicHit = /\b(or|and)\b\s+\d+\s*=\s*\d+/.test(v);

  return (kwHit && opHit) || logicHit;
}
