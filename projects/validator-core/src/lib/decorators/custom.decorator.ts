import 'reflect-metadata';
import { VALIDATOR_KEYS } from '../metadata/validator-keys';

export function Custom(fn: (value: any, object?: any) => boolean) {
  return (target: any, propertyKey: string) => {
    Reflect.defineMetadata(VALIDATOR_KEYS.CUSTOM, fn, target, propertyKey);
  };
}
