import 'reflect-metadata';

export type SecurePreset = 'basic' | 'strict' | 'paranoid';

export function SecureForm(preset: SecurePreset = 'basic') {
  return (target: any) => {
    Reflect.defineMetadata('secure:preset', preset, target);
  };
}
