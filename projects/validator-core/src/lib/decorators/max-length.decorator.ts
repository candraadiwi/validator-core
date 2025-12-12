import 'reflect-metadata';
import { VALIDATOR_KEYS } from '../metadata/validator-keys';

export function MaxLength(max: number) {
  return (target: any, propertyKey: string) => {
    Reflect.defineMetadata(VALIDATOR_KEYS.MAX_LENGTH, max, target, propertyKey);
  };
}
