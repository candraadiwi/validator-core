import 'reflect-metadata';
import { VALIDATOR_KEYS } from '../metadata/validator-keys';

export function Regex(pattern: RegExp) {
  return (target: any, propertyKey: string) => {
    Reflect.defineMetadata(VALIDATOR_KEYS.REGEX, pattern, target, propertyKey);
  };
}
