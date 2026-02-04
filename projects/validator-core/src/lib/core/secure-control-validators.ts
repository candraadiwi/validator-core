import 'reflect-metadata';
import { AbstractControl, ValidationErrors } from '@angular/forms';

import { sanitizeText, basicNormalize } from '../security/sanitizer';
import { sanitizeRichHtml } from '../security/html-sanitizer';
import { scoreThreat } from '../security/threat-score';

import {
  detectXSS,
  detectSQLi,
  detectTemplateInjection,
  detectCommandInjection
} from '../security/detectors';

export function buildSecureControlValidators(modelClass: any) {
  const instance = new modelClass();
  const preset: 'basic' | 'strict' | 'paranoid' =
    Reflect.getMetadata('secure:preset', modelClass) || 'basic';

  const validators: Record<
    string,
    ((c: AbstractControl) => ValidationErrors | null)[]
  > = {};

  Object.keys(instance).forEach(key => {
    validators[key] = [
      (control: AbstractControl): ValidationErrors | null => {
        let value = control.value;
        if (typeof value !== 'string') return null;

        const isRich = Reflect.getMetadata('secure:richtext', instance, key);

        if (isRich) {
          control.setValue(sanitizeRichHtml(value), { emitEvent: false });
          return null;
        }

        value = basicNormalize(value);

        if (detectXSS(value)) return { xssDetected: true };
        if (detectSQLi(value)) return { sqlInjection: true };
        if (detectTemplateInjection(value)) return { templateInjection: true };
        if (detectCommandInjection(value)) return { commandInjection: true };

        const threatScore = scoreThreat(value);

        if (preset === 'paranoid' && threatScore >= 50) {
          return { securityThreat: true, score: threatScore };
        }

        if (preset === 'strict' && threatScore >= 30) {
          console.warn('[SECURITY WARNING]', { field: key, score: threatScore });
        }

        control.setValue(sanitizeText(value), { emitEvent: false });
        return null;
      }
    ];
  });

  return validators;
}
