import {
   registerDecorator,
   ValidationArguments,
   ValidationOptions,
   ValidatorConstraint,
   ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'isMatching', async: false })
export class IsMatchingConstraint implements ValidatorConstraintInterface {
   public validate(value: unknown, args: ValidationArguments) {
      const [relatedPropertyName] = args.constraints;
      const relatedValue = (args.object as Record<string, unknown>)[relatedPropertyName];
      return value === relatedValue;
   }

   public defaultMessage(args: ValidationArguments): string {
      const [relatedPropertyName] = args.constraints;
      return `Значение не совпадает с полем ${relatedPropertyName}`;
   }
}

export function isMatching(property: string, validationOptions?: ValidationOptions) {
   return (object: object, propertyName: string) => {
      registerDecorator({
         target: object.constructor,
         propertyName,
         options: validationOptions,
         constraints: [property],
         validator: IsMatchingConstraint,
      });
   };
}
