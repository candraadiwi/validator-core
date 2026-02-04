import {
  detectXSSExpert,
  detectSQLiExpert,
  detectCommandExpert,
  detectTemplateExpert
} from './detectors';

export function scoreThreat(input: string): number {
  let score = 0;

  if (detectXSSExpert(input)) score += 50;
  if (detectSQLiExpert(input)) score += 40;
  if (detectCommandExpert(input)) score += 40;
  if (detectTemplateExpert(input)) score += 30;

  return score;
}
