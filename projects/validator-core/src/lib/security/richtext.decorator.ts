import 'reflect-metadata';

export function RichText() {
  return (target: any, propertyKey: string) => {
    Reflect.defineMetadata('secure:richtext', true, target, propertyKey);
  };
}
