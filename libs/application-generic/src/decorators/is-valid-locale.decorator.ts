import { validateLocale } from '@novu/shared';
import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export function IsValidLocale(validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string) => {
    registerDecorator({
      name: 'isValidLocale',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          const result = validateLocale(value, args.property);

          return result.isValid;
        },
        defaultMessage(args: ValidationArguments) {
          // With `each: true`, args.value is the whole array, so report the first invalid item
          const invalidValue = Array.isArray(args.value)
            ? args.value.find((item) => !validateLocale(item).isValid)
            : args.value;
          const result = validateLocale(invalidValue, args.property);

          return result.errorMessage || `${args.property} must be a valid locale code`;
        },
      },
    });
  };
}
