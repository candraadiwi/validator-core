import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import 'reflect-metadata';
import { VALIDATOR_KEYS } from '../metadata/validator-keys';

export function buildValidator(modelClass: any): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const data = control.value ?? {};
    const instance = new modelClass();
    const errors: any = {};

    Object.keys(instance).forEach(key => {
      const value = data[key];

      const required = Reflect.getMetadata(VALIDATOR_KEYS.REQUIRED, instance, key);
      const minLength = Reflect.getMetadata(VALIDATOR_KEYS.MIN_LENGTH, instance, key);
      const maxLength = Reflect.getMetadata(VALIDATOR_KEYS.MAX_LENGTH, instance, key);
      const regex = Reflect.getMetadata(VALIDATOR_KEYS.REGEX, instance, key);
      const custom = Reflect.getMetadata(VALIDATOR_KEYS.CUSTOM, instance, key);

      if (required && !value) {
        errors[key] = { required: true };
        return;
      }

      if (minLength && (value?.length < minLength)) {
        errors[key] = { minLength: true };
        return;
      }

      if (maxLength && (value?.length > maxLength)) {
        errors[key] = { maxLength: true };
        return;
      }

      if (regex && !regex.test(value)) {
        errors[key] = { regex: true };
        return;
      }

      if (custom && !custom(value, data)) {
        errors[key] = { custom: true };
        return;
      }
    });

    return Object.keys(errors).length ? errors : null;
  };
}
