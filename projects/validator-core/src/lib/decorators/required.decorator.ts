import 'reflect-metadata';
import { VALIDATOR_KEYS } from '../metadata/validator-keys';

export function Required() {
  return (target: any, propertyKey: string) => {
    Reflect.defineMetadata(VALIDATOR_KEYS.REQUIRED, true, target, propertyKey);
  };
}
