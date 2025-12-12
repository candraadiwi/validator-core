import 'reflect-metadata';
import { VALIDATOR_KEYS } from '../metadata/validator-keys';

export function MinLength(min: number) {
  return (target: any, propertyKey: string) => {
    Reflect.defineMetadata(VALIDATOR_KEYS.MIN_LENGTH, min, target, propertyKey);
  };
}
